import { useEffect, useRef } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { AppText } from '@/components/AppText';
import { hapticSelect } from '@/lib/haptics';
import { radius, spacing, useColors } from '@/theme';

const ROW = 44;
const AMPM = ['오전', '오후'];
const HOURS = ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
const MINUTES = ['00', '15', '30', '45'];

type Props = { value: string; onChange: (time: string) => void };

/** 알람처럼 오전/오후, 시, 분을 따로 돌리는 휠. 분은 15분 단위. value는 'HH:MM' */
export function TimeWheel({ value, onChange }: Props) {
  const c = useColors();
  const hour = Number(value.slice(0, 2));
  const at = [hour < 12 ? 0 : 1, hour % 12, MINUTES.indexOf(value.slice(3))];

  function set(column: number, index: number) {
    const next = at.map((v, i) => (i === column ? index : v));
    onChange(`${String(next[0] * 12 + next[1]).padStart(2, '0')}:${MINUTES[next[2]]}`);
  }

  return (
    <View style={[styles.box, { backgroundColor: c.bgLayerBasement }]}>
      <View pointerEvents="none" style={[styles.window, { backgroundColor: c.bgLayerDefault, borderColor: c.strokeNeutralSubtle }]} />
      <Column label="오전 오후" items={AMPM} index={at[0]} onChange={(i) => set(0, i)} />
      <Column label="시" items={HOURS} index={at[1]} onChange={(i) => set(1, i)} />
      <Column label="분" items={MINUTES} index={at[2]} onChange={(i) => set(2, i)} />
    </View>
  );
}

type ColumnProps = { label: string; items: string[]; index: number; onChange: (index: number) => void };

function Column({ label, items, index, onChange }: ColumnProps) {
  const list = useRef<ScrollViewInstance>(null);
  /** 지금 휠이 놓인 칸. 놓이기 전(-1)의 스크롤 신호는 무시해요 */
  const current = useRef(-1);

  // 날짜마다 다른 시간을 정할 때처럼 밖에서 값이 바뀌면 휠을 그 칸으로 옮겨요
  useEffect(() => {
    if (current.current < 0 || current.current === index) return;
    current.current = index;
    list.current?.scrollTo({ y: index * ROW, animated: false });
  }, [index]);

  const clamp = (i: number) => Math.max(0, Math.min(items.length - 1, i));

  function move(i: number) {
    list.current?.scrollTo({ y: clamp(i) * ROW, animated: true });
  }

  return (
    <View
      style={styles.column}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ text: items[index] }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => move(index + (e.nativeEvent.actionName === 'increment' ? 1 : -1))}>
      <ScrollView
        ref={list}
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={ROW}
        decelerationRate="fast"
        scrollEventThrottle={16}
        style={Platform.OS === 'web' ? ({ scrollSnapType: 'y mandatory' } as object) : undefined}
        contentContainerStyle={styles.items}
        onLayout={() => {
          if (current.current >= 0) return;
          list.current?.scrollTo({ y: index * ROW, animated: false });
          current.current = index;
        }}
        onScroll={(e) => {
          const i = clamp(Math.round(e.nativeEvent.contentOffset.y / ROW));
          if (current.current < 0 || i === current.current) return;
          current.current = i;
          hapticSelect();
          onChange(i);
        }}>
        {items.map((text, i) => (
          <Pressable key={text} onPress={() => move(i)} style={[styles.item, Platform.OS === 'web' ? ({ scrollSnapAlign: 'center' } as object) : null]}>
            <AppText variant={i === index ? 'price' : 'body'} color={i === index ? 'fgNeutral' : 'fgNeutralSubtle'} style={styles.tabular}>
              {text}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', height: ROW * 5, borderRadius: radius.r4, paddingHorizontal: spacing.x2, overflow: 'hidden' },
  window: { position: 'absolute', left: spacing.x2, right: spacing.x2, top: ROW * 2, height: ROW, borderRadius: radius.r3, borderWidth: 1 },
  column: { flex: 1 },
  items: { paddingVertical: ROW * 2 },
  item: { height: ROW, alignItems: 'center', justifyContent: 'center' },
  tabular: { fontVariant: ['tabular-nums'] },
});
