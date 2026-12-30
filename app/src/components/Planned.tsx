import { StyleSheet, View } from 'react-native';

import { radius, spacing, useColors } from '@/theme';

import { AppText } from './AppText';

type Props = {
  /** 캔버스 화면 번호. 예: "1R" */
  canvas: string;
  /** 이 화면에서 만들 것 */
  items: string[];
};

/**
 * 아직 만들지 않은 화면 자리 표시.
 * 어떤 캔버스 화면을 옮길지와 들어갈 기능을 보여 줘요. 화면을 만들면 지워요.
 */
export function Planned({ canvas, items }: Props) {
  const c = useColors();
  return (
    <View style={[styles.card, { backgroundColor: c.bgLayerBasement }]}>
      <AppText variant="label" color="fgNeutralMuted">
        만들 예정 · 캔버스 {canvas}
      </AppText>
      {items.map((item) => (
        <AppText key={item} variant="body" color="fgNeutral">
          · {item}
        </AppText>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.r4, padding: spacing.x4, gap: spacing.x2 },
});
