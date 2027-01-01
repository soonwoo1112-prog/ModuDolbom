import { useIsFocused } from 'expo-router';
import { useEffect } from 'react';

/**
 * 화면이 보일 때마다 run을 불러요. 처음 열릴 때와 다른 화면에서 돌아올 때 모두요.
 * useFocusEffect는 iOS 기본 탭의 첫 화면에서 처음 신호를 놓쳐서(Expo Router 58.1) 쓰지 않아요.
 * run은 useCallback으로 감싸 주세요.
 */
export function useOnFocus(run: () => void) {
  const focused = useIsFocused();
  useEffect(() => {
    if (focused) run();
  }, [focused, run]);
}
