import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';

/**
 * 탭 화면에서 아래에 고정된 버튼이 iOS 탭 막대에 가리지 않게, 탭 막대 위까지만 차지해요.
 * Android는 기본 탭이 이미 막대 위까지만 그리고, 웹은 탭이 아래에 따로 있어요.
 */
export function AboveTabBar({ children }: { children: ReactNode }) {
  if (Platform.OS !== 'ios') return <View style={styles.flex}>{children}</View>;
  return (
    <SafeAreaView edges={{ bottom: true }} style={styles.flex}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ flex: { flex: 1 } });
