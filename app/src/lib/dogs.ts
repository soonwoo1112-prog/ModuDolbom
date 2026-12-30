import { useCallback, useState } from 'react';

import { useAuth } from './auth';
import type { Enums, Tables, TablesInsert } from './database.types';
import { isSupabaseConfigured, supabase } from './supabase';

export type Dog = Tables<'dogs'>;
export type DogSize = Enums<'dog_size'>;

export const DOG_SIZES: { id: DogSize; label: string; note: string }[] = [
  { id: 'small', label: '소형', note: '10kg 미만' },
  { id: 'medium', label: '중형', note: '10~25kg' },
  { id: 'large', label: '대형', note: '25kg 이상' },
];

export function sizeLabel(size: DogSize): string {
  return DOG_SIZES.find((s) => s.id === size)?.label ?? '';
}

/** 서버 없이 둘러보는 미리보기용 강아지(캔버스의 보리, 콩이) */
const PREVIEW_DOGS: Dog[] = [
  { id: 'preview-bori', owner_id: 'preview', name: '보리', size: 'medium', breed: '진돗개 믹스', birth_year: 2023, notes: null, photo_path: null, created_at: '' },
  { id: 'preview-kong', owner_id: 'preview', name: '콩이', size: 'small', breed: '푸들 믹스', birth_year: 2021, notes: null, photo_path: null, created_at: '' },
];

/** 내 강아지 목록. 등록한 순서대로. 화면에서 refresh()를 불러 채워요(예: useFocusEffect). */
export function useMyDogs() {
  const { session } = useAuth();
  const [dogs, setDogs] = useState<Dog[]>(isSupabaseConfigured ? [] : PREVIEW_DOGS);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const userId = session?.user.id;

  const refresh = useCallback(async () => {
    if (!supabase || !userId) return;
    setLoading(true);
    const { data, error: err } = await supabase
      .from('dogs')
      .select('*')
      .eq('owner_id', userId)
      .order('created_at', { ascending: true });
    setLoading(false);
    if (err) {
      setError('강아지 목록을 불러오지 못했어요.');
      return;
    }
    setError(null);
    setDogs(data ?? []);
  }, [userId]);

  return { dogs, loading, error, refresh };
}

export async function addDog(dog: Omit<TablesInsert<'dogs'>, 'owner_id'>, ownerId: string) {
  if (!supabase) return { error: null };
  return supabase.from('dogs').insert({ ...dog, owner_id: ownerId });
}
