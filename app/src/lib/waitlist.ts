import type { Dong } from './area';
import { supabase } from './supabase';

export type WaitRole = 'guardian' | 'sitter';

/** 그 동네에 대기 신청한 이웃 수. 못 불러오면 null */
export async function fetchWaitCount(code: string): Promise<number | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc('waitlist_count', { p_dong_code: code });
  return error ? null : data;
}

/** 대기 신청하고 그 동네의 인원수를 받아요. 실패하면 null. contact는 normalizeContact를 거친 값이에요. */
export async function joinWaitlist(dong: Dong, role: WaitRole, contact: string): Promise<number | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc('join_waitlist', {
    p_dong_code: dong.code,
    p_dong_name: dong.name,
    p_role: role,
    p_contact: contact,
    p_consent: true,
  });
  return error ? null : data;
}
