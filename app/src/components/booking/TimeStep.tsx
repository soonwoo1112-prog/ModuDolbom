import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Checkbox } from '@/components/Checkbox';
import { hapticSelect } from '@/lib/haptics';
import { keyLabel, timeText } from '@/lib/schedule';
import { radius, spacing, useColors } from '@/theme';

import { TimeWheel } from './TimeWheel';

type Props = {
  /** 시간을 따로 정할 수 있는 날짜(요일)들 */
  keys: string[];
  kind: 'once' | 'repeat';
  timeOf: (key: string) => string;
  /** 지금 휠로 바꾸는 날. 모두 같은 시간이면 null */
  editing: string | null;
  onEditing: (key: string | null) => void;
  onTime: (time: string) => void;
};

/** 캔버스 1R의 시간. 몇 시에 나갈까요? */
export function TimeStep({ keys, kind, timeOf, editing, onEditing, onTime }: Props) {
  const c = useColors();
  const perDay = editing !== null;
  const label = `${kind === 'once' ? '날짜' : '요일'}마다 시간 다르게 정하기`;
  return (
    <View style={styles.wrap}>
      <TimeWheel value={timeOf(editing ?? keys[0])} onChange={onTime} />
      {keys.length > 1 ? (
        <Checkbox on={perDay} onChange={(on) => onEditing(on ? keys[0] : null)} label={label}>
          <AppText variant="body">{label}</AppText>
        </Checkbox>
      ) : null}
      {perDay ? (
        <View style={styles.list}>
          <AppText variant="detail" color="fgNeutralSubtle">
            바꿀 날을 누르고 위에서 시간을 돌려요
          </AppText>
          <View style={[styles.rows, { backgroundColor: c.bgLayerBasement }]} accessibilityRole="radiogroup" accessibilityLabel={label}>
            {keys.map((k) => {
              const on = k === editing;
              return (
                <Pressable
                  key={k}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={`${keyLabel(k)}, ${timeText(timeOf(k))}`}
                  onPress={() => {
                    hapticSelect();
                    onEditing(k);
                  }}
                  style={[styles.row, { borderColor: on ? c.fgNeutral : 'transparent', backgroundColor: on ? c.bgLayerDefault : 'transparent' }]}>
                  <AppText variant="body">{keyLabel(k)}</AppText>
                  <AppText variant="listTitle" style={styles.tabular}>
                    {timeText(timeOf(k))}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.x4 },
  list: { gap: spacing.x2 },
  rows: { borderRadius: radius.r4, padding: spacing.x1 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, borderRadius: radius.r3, borderWidth: 2, paddingHorizontal: spacing.x4 },
  tabular: { fontVariant: ['tabular-nums'] },
});
