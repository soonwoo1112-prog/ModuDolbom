import type { Session } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppState, Platform } from 'react-native';

import { tokenFromEmailLink } from './auth-link';
import type { Tables } from './database.types';
import { supabase } from './supabase';

export type Profile = Tables<'profiles'>;

type AuthState = {
  /** 처음 저장된 로그인 상태를 읽을 때까지 false */
  ready: boolean;
  session: Session | null;
  /** 로그인했지만 아직 가입(역할, 이름)을 마치지 않았으면 null */
  profile: Profile | null;
  /** 지금 로그인한 사람의 프로필을 다 읽었으면 true(없다는 것까지 확인) */
  profileReady: boolean;
  /** 메일 링크로 들어왔는데 로그인에 실패했을 때의 안내 */
  linkError: string | null;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

/** 이메일 링크를 누르면 돌아올 앱 주소. Expo Go에서는 exp://…/--/auth/callback, 앱에서는 modudolbom://auth/callback */
export const authRedirectUrl = Linking.createURL('auth/callback');

/**
 * 메일 링크로 돌아온 주소에서 로그인 정보를 꺼내 로그인해요.
 * Supabase는 주소 끝(# 뒤)에 access_token, refresh_token 또는 error를 붙여 보내요.
 * 로그인 정보가 없는 주소면 false를 돌려줘요.
 */
async function signInFromUrl(url: string): Promise<boolean> {
  if (!supabase) return false;
  const query = url.includes('#') ? url.split('#')[1] : (url.split('?')[1] ?? '');
  const params = new URLSearchParams(query);

  const errorCode = params.get('error_code') ?? params.get('error');
  if (errorCode) {
    throw new Error(
      errorCode === 'otp_expired'
        ? '로그인 링크가 만료됐어요. 다시 받아 주세요.'
        : '로그인 링크를 열지 못했어요. 다시 받아 주세요.',
    );
  }

  // PKCE 방식이면 주소에 code가 와요
  const code = params.get('code');
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) throw new Error(linkErrorText(error));
    return true;
  }

  const access_token = params.get('access_token');
  const refresh_token = params.get('refresh_token');
  if (!access_token || !refresh_token) return false;

  const { error } = await supabase.auth.setSession({ access_token, refresh_token });
  if (error) throw error;
  return true;
}

/** 붙여 넣은 메일 링크로 로그인해요. 어느 기기에서 요청했는지와 상관없이 돼요. 성공하면 null, 아니면 안내 문구 */
export async function signInWithEmailLink(link: string): Promise<string | null> {
  const token_hash = tokenFromEmailLink(link);
  if (!token_hash) return '로그인 링크가 아니에요. 메일의 Sign in 링크 주소를 복사해 주세요';
  if (!supabase) return null;
  const { error } = await supabase.auth.verifyOtp({ token_hash, type: 'email' });
  return error ? '이미 썼거나 만료된 링크예요. 메일을 다시 받아 주세요' : null;
}

/** 다른 기기에서 요청한 링크를 열면 이 기기에는 확인할 열쇠가 없어요 */
function linkErrorText(error: Error): string {
  return error.name === 'AuthPKCECodeVerifierMissingError'
    ? '로그인 메일을 요청한 휴대폰에서 링크를 열어 주세요'
    : '로그인 링크를 열지 못했어요. 메일을 다시 받아 주세요';
}

/** 콜백 화면이 주소의 code로 직접 로그인할 때 써요(주소를 놓쳤을 때 대비) */
export async function signInWithCode(code: string): Promise<string | null> {
  if (!supabase) return null;
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  return error ? linkErrorText(error) : null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(!supabase);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [linkError, setLinkError] = useState<string | null>(null);
  /** 프로필을 다 읽은 사람의 id */
  const [profileFor, setProfileFor] = useState<string | null>(null);

  const loadProfile = useCallback(async (userId: string | undefined) => {
    if (!supabase || !userId) {
      setProfile(null);
      setProfileFor(null);
      return;
    }
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    setProfile(data ?? null);
    setProfileFor(userId);
  }, []);

  // 저장된 로그인 상태 읽기, 그리고 로그인·로그아웃이 바뀔 때마다 따라가기
  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let alive = true;

    client.auth.getSession().then(async ({ data }) => {
      if (!alive) return;
      setSession(data.session);
      await loadProfile(data.session?.user.id);
      if (alive) setReady(true);
    });

    const { data: sub } = client.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      // 콜백 안에서 바로 Supabase를 다시 부르면 멈출 수 있어서 한 박자 뒤에 불러요(Supabase 권장)
      setTimeout(() => loadProfile(next?.user.id), 0);
    });

    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, [loadProfile]);

  // 휴대폰 앱이 화면에 있을 때만 로그인 토큰을 자동으로 새로 받아요(Supabase 권장)
  useEffect(() => {
    if (!supabase || Platform.OS === 'web') return;
    const client = supabase;
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') client.auth.startAutoRefresh();
      else client.auth.stopAutoRefresh();
    });
    return () => sub.remove();
  }, []);

  // 메일 링크로 앱이 열리면 로그인. 같은 주소는 한 번만 처리해요.
  const url = Linking.useLinkingURL();
  const handled = useRef<string | null>(null);
  useEffect(() => {
    if (!url || handled.current === url) return;
    handled.current = url;
    if (__DEV__) console.log('[로그인] 앱이 받은 주소:', url);
    // 로그인 콜백 주소가 아니면(앱을 그냥 열었을 때) 아무것도 하지 않아요
    if (!url.includes('auth/callback')) return;
    signInFromUrl(url)
      .then((signedIn) => setLinkError(signedIn ? null : '로그인 정보를 찾지 못했어요. 메일을 다시 받아 주세요.'))
      .catch((e: Error) => setLinkError(e.message));
  }, [url]);

  const value: AuthState = {
    ready,
    session,
    profile,
    linkError,
    profileReady: !session || profileFor === session.user.id,
    refreshProfile: () => loadProfile(session?.user.id),
    signOut: async () => {
      await supabase?.auth.signOut();
      setProfile(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth는 AuthProvider 안에서만 써요');
  return ctx;
}
