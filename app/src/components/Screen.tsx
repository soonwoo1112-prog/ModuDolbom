import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { spacing, useColors } from '@/theme';

import { AppText } from './AppText';

type Props = {
  /** 화면에서 할 일을 묻는 큰 제목. 예: "누구를 산책시킬까요?" */
  title: string;
  children?: ReactNode;
};

/** 탭 화면의 기본 틀: 안전 영역, 스크롤, 화면 제목. */
export function Screen({ title, children }: Props) {
  const c = useColors();
  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <ScrollView contentContainerStyle={styles.content} contentInsetAdjustmentBehavior="automatic">
        <AppText variant="screenTitle" accessibilityRole="header">
          {title}
        </AppText>
        <View style={styles.body}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: spacing.x4, paddingTop: spacing.x5, paddingBottom: spacing.x14 },
  body: { marginTop: spacing.x6, gap: spacing.x3 },
});
