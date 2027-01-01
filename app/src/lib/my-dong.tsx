import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { OPEN_DONGS, type Dong } from './area';

/** 로그인 전에 고른 동네. 메일 링크로 앱이 다시 열려도 남아 있게 휴대폰에 저장해요. */
const KEY = 'md-dong';

type MyDongState = {
  /** 저장된 동네를 읽을 때까지 false */
  ready: boolean;
  /** 열려 있는 동네를 골랐을 때만 있어요 */
  dong: Dong | null;
  setDong: (dong: Dong | null) => void;
};

const MyDongContext = createContext<MyDongState | null>(null);

export function MyDongProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [dong, setDongState] = useState<Dong | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((code) => setDongState(OPEN_DONGS.find((d) => d.code === code) ?? null))
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  function setDong(next: Dong | null) {
    setDongState(next);
    (next ? AsyncStorage.setItem(KEY, next.code) : AsyncStorage.removeItem(KEY)).catch(() => {});
  }

  return <MyDongContext.Provider value={{ ready, dong, setDong }}>{children}</MyDongContext.Provider>;
}

export function useMyDong(): MyDongState {
  const ctx = useContext(MyDongContext);
  if (!ctx) throw new Error('useMyDong은 MyDongProvider 안에서만 써요');
  return ctx;
}
