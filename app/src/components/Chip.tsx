import { StyleSheet } from 'react-native';

import { hapticSelect } from '@/lib/haptics';
import { spacing, useColors } from '@/theme';

import { AppText } from './AppText';
import { PressableScale } from './PressableScale';

type Props = {
  label: string;
  on: boolean;
  onPress: () => void;
  /** 여러 개를 함께 고를 수 있으면 true */
  multi?: boolean;
  /** 요일처럼 좁은 칩을 한 줄에 나란히 놓을 때 */
  compact?: boolean;
};

/** 여러 개 중에서 고르는 작은 칩. 고름은 2px 진한 테두리(초록 아님). */
export function Chip({ label, on, onPress, multi = false, compact = false }: Props) {
  const c = useColors();
  return (
    <PressableScale
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: on }}
      accessibilityLabel={label}
      hitSlop={2}
      outerStyle={compact ? styles.compactOuter : undefined}
      onPress={() => {
        hapticSelect();
        onPress();
      }}
      style={(pressed) => [
        styles.chip,
        compact && styles.compact,
        { backgroundColor: pressed ? c.bgNeutralWeak : c.bgLayerDefault, borderColor: on ? c.fgNeutral : c.strokeNeutralWeak, borderWidth: on ? 2 : 1, margin: on ? 0 : 1 },
      ]}>
      <AppText variant="buttonSmall">{label}</AppText>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: { height: 40, minWidth: 48, borderRadius: 9999, paddingHorizontal: spacing.x4, alignItems: 'center', justifyContent: 'center' },
  compactOuter: { flex: 1, maxWidth: 56 },
  compact: { minWidth: 0, paddingHorizontal: 0 },
});
