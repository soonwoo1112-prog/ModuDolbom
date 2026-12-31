import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing, useColors } from '@/theme';

type Props = { children: ReactNode; line?: boolean; insetBottom?: boolean };

/** 화면 아래 버튼 칸(components.md BottomCTA): 위 12, 아래 안전 영역 + 12(없으면 20), 좌우 20. */
export function BottomCTA({ children, line = false, insetBottom = true }: Props) {
  const c = useColors();
  const { bottom } = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.cta,
        { paddingBottom: insetBottom ? (bottom > 0 ? bottom + spacing.ctaGap : spacing.x5) : spacing.ctaGap },
        line && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: c.strokeNeutralSubtle },
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  cta: { paddingTop: spacing.ctaGap, paddingHorizontal: spacing.gutter, gap: spacing.x2 },
});
