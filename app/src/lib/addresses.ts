import { useCallback, useState } from 'react';

import { useAuth } from './auth';
import type { Tables } from './database.types';
import { isSupabaseConfigured, supabase } from './supabase';

export type Address = Tables<'addresses'>;
export type EntryMethod = 'code' | 'call' | 'open';

/** 새 주소를 만들거나 고칠 때 쓰는 칸 */
export type AddressDraft = Pick<
  Address,
  'label' | 'road_address' | 'detail' | 'entry_method' | 'entry_code' | 'dong_code' | 'dong_name' | 'building_name' | 'complex_id'
>;

export const ADDRESS_LABELS = ['집', '회사', '부모님 댁', '기타'];
export const ENTRY_METHODS: { id: EntryMethod; label: string }[] = [
  { id: 'code', label: '비밀번호' },
  { id: 'call', label: '호출' },
  { id: 'open', label: '열려 있어요' },
];

export function addressLine(a: Pick<Address, 'road_address' | 'detail'>): string {
  return [a.road_address, a.detail].filter(Boolean).join(', ');
}

/** 목록에는 비밀번호를 그대로 보여 주지 않아요 */
export function entryText(a: Pick<Address, 'entry_method' | 'entry_code'>): string {
  if (a.entry_method === 'code') return '공동현관 비밀번호로 들어와요';
  if (a.entry_method === 'call') return a.entry_code ? `${a.entry_code}호 호출해요` : '호출하면 열어 드려요';
  return '현관이 열려 있어요';
}

/** 내 주소. 기본 주소가 맨 위 */
export function useMyAddresses() {
  const { session } = useAuth();
  const userId = session?.user.id;
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loaded, setLoaded] = useState(!isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!supabase || !userId) return;
    const { data, error: err } = await supabase
      .from('addresses')
      .select('*')
      .eq('owner_id', userId)
      .order('is_default', { ascending: false })
      .order('created_at', { ascending: true });
    setError(err ? '주소를 불러오지 못했어요. 잠시 뒤에 다시 시도해 주세요' : null);
    if (!err) {
      setAddresses(data);
      setLoaded(true);
    }
  }, [userId]);

  /** 저장한 주소를 돌려줘요. 실패하면 null. 첫 주소는 기본 주소가 돼요 */
  async function save(draft: AddressDraft, id: string | null): Promise<Address | null> {
    if (!supabase) {
      // 서버 없는 미리보기: 화면 안에서만 기억해요
      const row = { id: id ?? `preview-${addresses.length}`, owner_id: 'preview', lat: null, lng: null, pickup_note: null, is_default: !addresses.length, created_at: '', ...draft };
      setAddresses((list) => (id ? list.map((a) => (a.id === id ? { ...a, ...draft } : a)) : [...list, row]));
      return row;
    }
    if (!userId) return null;
    const table = supabase.from('addresses');
    const { data, error: err } = await (id
      ? table.update(draft).eq('id', id).select().single()
      : table.insert({ ...draft, owner_id: userId, is_default: loaded && !addresses.length }).select().single());
    if (err) return null;
    setAddresses((list) => (id ? list.map((a) => (a.id === id ? data : a)) : [...list, data]));
    return data;
  }

  /** 처음 적은 픽업 안내를 주소에 남겨 다음 예약 때 미리 채워요 */
  async function rememberPickupNote(id: string, note: string) {
    setAddresses((list) => list.map((a) => (a.id === id ? { ...a, pickup_note: note } : a)));
    await supabase?.from('addresses').update({ pickup_note: note }).eq('id', id);
  }

  return { addresses, loaded, error, refresh, save, rememberPickupNote };
}
