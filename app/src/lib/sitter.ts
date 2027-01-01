import { useCallback, useState } from 'react';

import { useAuth, type Profile } from './auth';
import type { Tables } from './database.types';
import { defaultSettings, toMinutes, toPayload, type SitterSettings } from './sitter-settings';
import { isSupabaseConfigured, supabase } from './supabase';

export type SitterStatus = Tables<'sitter_profiles'>['status'];

/** 내 시터 설정과 승인 상태. 화면이 보일 때 refresh()를 불러요 */
export function useMySitter() {
  const { session } = useAuth();
  const userId = session?.user.id;
  const [settings, setSettings] = useState<SitterSettings | null>(isSupabaseConfigured ? null : defaultSettings);
  const [status, setStatus] = useState<SitterStatus>('applied');
  /** 서비스 설정을 한 번이라도 저장했는지 */
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!supabase || !userId) return;
    const [profile, hours, home] = await Promise.all([
      supabase.from('sitter_profiles').select('*').eq('user_id', userId).maybeSingle(),
      supabase.from('sitter_weekly_hours').select('weekday,start_time,end_time').eq('sitter_id', userId),
      supabase.from('sitter_homes').select('road_address,dong_code,dong_name,complex_id,building_name,show_same_complex').eq('user_id', userId).maybeSingle(),
    ]);
    const p = profile.data;
    if (profile.error || hours.error || home.error || !p) {
      setError('시터 정보를 불러오지 못했어요');
      return;
    }
    setError(null);
    setStatus(p.status);
    setReady(!!home.data);
    // 아직 저장한 적이 없으면 기본값에서 시작해요
    setSettings(
      home.data && p.price_30 && p.price_60 && p.price_90
        ? {
            intro_line: p.intro_line ?? '',
            price_30: p.price_30,
            price_60: p.price_60,
            price_90: p.price_90,
            booking_deadline_days: p.booking_deadline_days,
            free_cancel_days: p.free_cancel_days,
            is_visible: p.is_visible,
            accepts_repeat: p.accepts_repeat,
            accepts_two: p.accepts_two,
            accepts_sizes: p.accepts_sizes,
            max_walks_per_day: p.max_walks_per_day,
            hours: Object.fromEntries(hours.data.map((h) => [h.weekday, [toMinutes(h.start_time), toMinutes(h.end_time)]])),
            home: home.data,
          }
        : defaultSettings,
    );
  }, [userId]);

  return { settings, status, ready, error, refresh };
}

export async function saveSitterSettings(settings: SitterSettings): Promise<boolean> {
  if (!supabase) return true;
  const { error } = await supabase.rpc('save_sitter_settings', { p: toPayload(settings) });
  return !error;
}

/** 더보기에서 다른 역할을 시작해요. 시터는 "가입 신청" 상태로 시작해요 */
export async function startRole(role: 'guardian' | 'sitter', profile: Profile): Promise<boolean> {
  if (!supabase) return true;
  if (role === 'sitter') {
    const { error } = await supabase.from('sitter_profiles').upsert({ user_id: profile.id }, { onConflict: 'user_id', ignoreDuplicates: true });
    if (error) return false;
  }
  const { error } = await supabase.from('profiles').update(role === 'sitter' ? { is_sitter: true } : { is_guardian: true }).eq('id', profile.id);
  return !error;
}
