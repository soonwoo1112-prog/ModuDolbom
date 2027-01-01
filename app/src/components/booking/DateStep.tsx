import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Checkbox } from '@/components/Checkbox';
import { Segmented } from '@/components/Choice';
import { hapticSelect } from '@/lib/haptics';
import { WEEK_NAMES, WEEK_ORDER, type Now, type Schedule } from '@/lib/schedule';
import { spacing, useColors } from '@/theme';

import { Calendar } from './Calendar';

type Props = { value: Schedule; onChange: (next: Schedule) => void; now: Now };

/** 캔버스 1-1, 1-2. 언제 맡길까요? */
export function DateStep({ value, onChange, now }: Props) {
  const c = useColors();
  return (
    <View style={styles.wrap}>
      <Segmented
        label="한 번 또는 매주 반복"
        items={[
          { id: 'once', label: '한 번', note: '여러 날도 돼요' },
          { id: 'repeat', label: '매주 반복', note: '요일을 정해요' },
        ]}
        value={value.kind}
        onChange={(id) => onChange({ ...value, kind: id as Schedule['kind'] })}
      />
      {value.kind === 'repeat' ? (
        <>
          <View style={styles.weeks} accessibilityLabel="산책하는 요일">
            {WEEK_ORDER.map((w) => {
              const on = value.weekdays.includes(w);
              return (
                <Pressable
                  key={w}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={`${WEEK_NAMES[w]}요일`}
                  onPress={() => {
                    hapticSelect();
                    onChange({ ...value, weekdays: on ? value.weekdays.filter((x) => x !== w) : [...value.weekdays, w] });
                  }}
                  style={({ pressed }) => [styles.week, { backgroundColor: on ? c.bgNeutralSolid : pressed ? c.bgNeutralWeakPressed : c.bgNeutralWeak }]}>
                  <AppText variant="buttonSmall" color={on ? 'fgOnNeutralSolid' : 'fgNeutral'}>
                    {WEEK_NAMES[w]}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          <Checkbox on={value.noEnd} onChange={(noEnd) => onChange({ ...value, noEnd, end: null })} label="끝나는 날 없이 계속">
            <AppText variant="body">끝나는 날 없이 계속</AppText>
          </Checkbox>
        </>
      ) : null}
      {/* 한 번과 반복은 보고 있던 달을 따로 기억해요 */}
      <Calendar key={value.kind} value={value} onChange={onChange} now={now} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.x4 },
  weeks: { flexDirection: 'row', justifyContent: 'space-between' },
  week: { width: 44, height: 44, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
});
