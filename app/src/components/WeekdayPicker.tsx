import { Pressable, StyleSheet, View } from 'react-native';

import { hapticSelect } from '@/lib/haptics';
import { WEEK_NAMES, WEEK_ORDER } from '@/lib/schedule';
import { useColors } from '@/theme';

import { AppText } from './AppText';

type Props = { label: string; value: number[]; onToggle: (weekday: number) => void };

/** 요일 일곱 개를 한 줄에. 여러 개를 고를 수 있어요(0=일요일). */
export function WeekdayPicker({ label, value, onToggle }: Props) {
  const c = useColors();
  return (
    <View style={styles.row} accessibilityLabel={label}>
      {WEEK_ORDER.map((w) => {
        const on = value.includes(w);
        return (
          <Pressable
            key={w}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            accessibilityLabel={`${WEEK_NAMES[w]}요일`}
            onPress={() => {
              hapticSelect();
              onToggle(w);
            }}
            style={({ pressed }) => [styles.day, { backgroundColor: on ? c.bgNeutralSolid : pressed ? c.bgNeutralWeakPressed : c.bgNeutralWeak }]}>
            <AppText variant="buttonSmall" color={on ? 'fgOnNeutralSolid' : 'fgNeutral'}>
              {WEEK_NAMES[w]}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { width: 44, height: 44, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
});
