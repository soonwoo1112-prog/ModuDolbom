import { StyleSheet } from 'react-native';

import { hapticSelect } from '@/lib/haptics';
import { spacing, useColors } from '@/theme';

import { AppText } from './AppText';
import { PressableScale } from './PressableScale';

type Props = { label: string; on: boolean; onPress: () => void };

/** 여러 개 중 하나를 고르는 작은 칩. 고름은 2px 진한 테두리(초록 아님). */
export function Chip({ label, on, onPress }: Props) {
  const c = useColors();
  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityState={{ checked: on }}
      accessibilityLabel={label}
      hitSlop={2}
      onPress={() => {
        hapticSelect();
        onPress();
      }}
      style={(pressed) => [
        styles.chip,
        { backgroundColor: pressed ? c.bgNeutralWeak : c.bgLayerDefault, borderColor: on ? c.fgNeutral : c.strokeNeutralWeak, borderWidth: on ? 2 : 1, margin: on ? 0 : 1 },
      ]}>
      <AppText variant="buttonSmall">{label}</AppText>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: { height: 40, minWidth: 48, borderRadius: 9999, paddingHorizontal: spacing.x4, alignItems: 'center', justifyContent: 'center' },
});
