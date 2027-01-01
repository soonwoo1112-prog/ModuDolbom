import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { hapticSelect } from '@/lib/haptics';
import { calendarHint, isDayOpen, keyLabel, lastOpenDay, monthCells, pickDay, shiftMonth, walkDays, WEEK_NAMES, type Now, type Schedule } from '@/lib/schedule';
import { radius, spacing, useColors } from '@/theme';

type Props = { value: Schedule; onChange: (next: Schedule) => void; now: Now };

/** 캔버스 1R의 달력. 고른 날은 검은 원, 반복은 기간을 띠로, 산책하는 날은 점으로 보여 줘요. */
export function Calendar({ value, onChange, now }: Props) {
  const c = useColors();
  const thisMonth = now.day.slice(0, 7);
  const [month, setMonth] = useState((value.days[0] ?? value.start ?? now.day).slice(0, 7));
  const lastMonth = lastOpenDay(value, now).slice(0, 7);

  const cells = monthCells(month);
  const repeat = value.kind === 'repeat';
  const walks = new Set(walkDays(value, cells[cells.length - 1] ?? undefined));
  const { start, end } = value;

  return (
    <View style={[styles.box, { backgroundColor: c.bgLayerBasement }]}>
      <View style={styles.head}>
        <MonthButton icon="chevron-left" label="지난달 보기" disabled={month <= thisMonth} onPress={() => setMonth(shiftMonth(month, -1))} />
        <AppText variant="cardTitle" accessibilityRole="header">
          {month.slice(0, 4)}년 {Number(month.slice(5))}월
        </AppText>
        <MonthButton icon="chevron-right" label="다음 달 보기" disabled={month >= lastMonth} onPress={() => setMonth(shiftMonth(month, 1))} />
      </View>
      <AppText variant="detail" color="fgNeutralSubtle" style={styles.hint} accessibilityLiveRegion="polite">
        {calendarHint(value)}
      </AppText>
      <View style={styles.grid} accessible={false}>
        {WEEK_NAMES.map((w, i) => (
          <View key={w} style={styles.dow}>
            <AppText variant="tag" color={i === 0 ? 'fgCritical' : i === 6 ? 'fgInformative' : 'fgNeutralSubtle'}>
              {w}
            </AppText>
          </View>
        ))}
      </View>
      <View style={styles.grid}>
        {cells.map((day, i) => {
          if (!day) return <View key={`blank-${i}`} style={styles.cell} />;
          const open = isDayOpen(value, day, now);
          const on = repeat ? day === start || day === end : value.days.includes(day);
          const walk = repeat && walks.has(day);
          const inBand = repeat && !!start && !!end && start !== end && day >= start && day <= end;
          return (
            <Pressable
              key={day}
              accessibilityRole="button"
              accessibilityState={{ selected: on, disabled: !open }}
              accessibilityLabel={`${keyLabel(day)}${day === now.day ? ', 오늘' : ''}${walk ? ', 산책하는 날' : ''}`}
              disabled={!open}
              onPress={() => {
                hapticSelect();
                onChange(pickDay(value, day));
              }}
              style={styles.cell}>
              {({ pressed }) => (
                <>
                  {inBand ? (
                    <View style={[styles.band, { backgroundColor: c.bgNeutralWeakPressed, left: day === start ? '50%' : 0, right: day === end ? '50%' : 0 }]} />
                  ) : null}
                  <View
                    style={[
                      styles.num,
                      day === now.day && { borderWidth: 1.5, borderColor: c.fgNeutral },
                      pressed && { backgroundColor: c.bgNeutralWeakPressed },
                      on && { backgroundColor: c.bgNeutralSolid },
                    ]}>
                    <AppText variant={on || walk ? 'listTitle' : 'body'} color={on ? 'fgOnNeutralSolid' : open || walk ? 'fgNeutral' : 'fgDisabled'} style={styles.tabular}>
                      {Number(day.slice(8))}
                    </AppText>
                  </View>
                  {walk && !on ? <View style={[styles.dot, { backgroundColor: c.fgNeutral }]} /> : null}
                </>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function MonthButton({ icon, label, disabled, onPress }: { icon: 'chevron-left' | 'chevron-right'; label: string; disabled: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={styles.monthBtn}>
      <Icon name={icon} size={20} color={disabled ? 'fgDisabled' : 'fgNeutral'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: radius.r4, paddingHorizontal: spacing.x3, paddingTop: spacing.x2, paddingBottom: spacing.x3 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  monthBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  hint: { textAlign: 'center', marginBottom: spacing.x3 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  dow: { width: `${100 / 7}%`, alignItems: 'center', paddingBottom: spacing.x1 },
  cell: { width: `${100 / 7}%`, height: 44, alignItems: 'center', justifyContent: 'center' },
  band: { position: 'absolute', top: 4, bottom: 4 },
  num: { width: 36, height: 36, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', bottom: 5, width: 4, height: 4, borderRadius: 9999 },
  tabular: { fontVariant: ['tabular-nums'] },
});
