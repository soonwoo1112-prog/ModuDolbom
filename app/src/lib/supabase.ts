import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

import type { Database } from './database.types';

/**
 * Supabase 연결 정보는 app/.env에 넣어요(.env.example 참고). 커밋하지 않아요.
 * 아직 프로젝트가 없으면 null이고, 앱은 화면만 보여 줘요.
 */
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(url && key);

export const supabase =
  url && key
    ? createClient<Database>(url, key, {
        auth: {
          // 웹은 브라우저 저장소를 쓰고, 휴대폰은 AsyncStorage에 로그인을 보관해요.
          storage: Platform.OS === 'web' ? undefined : AsyncStorage,
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: Platform.OS === 'web',
          // 휴대폰 앱은 메일 링크에 ?code= 로 받아요. 주소 끝(#)에 붙는 방식은 앱이 열릴 때 떨어질 수 있어요.
          flowType: 'pkce',
        },
      })
    : null;
