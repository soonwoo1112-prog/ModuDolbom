import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Checkbox } from '@/components/Checkbox';
import { Segmented } from '@/components/Choice';
import { WeekdayPicker } from '@/components/WeekdayPicker';
import type { Now, Schedule } from '@/lib/schedule';
import { spacing } from '@/theme';

import { Calendar } from './Calendar';

type Props = { value: Schedule; onChange: (next: Schedule) => void; now: Now };

/** 캔버스 1-1, 1-2. 언제 맡길까요? */
export function DateStep({ value, onChange, now }: Props) {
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
          <WeekdayPicker
            label="산책하는 요일"
            value={value.weekdays}
            onToggle={(w) => onChange({ ...value, weekdays: value.weekdays.includes(w) ? value.weekdays.filter((x) => x !== w) : [...value.weekdays, w] })}
          />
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
});
