import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/** 고를 때 가벼운 진동(디자인 시스템 4-7). 웹에서는 아무것도 하지 않아요. */
export function hapticSelect() {
  if (Platform.OS === 'web') return;
  Haptics.selectionAsync().catch(() => {});
}

/** 끝냈을 때(저장, 가입 완료) 진동. */
export function hapticSuccess() {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}
