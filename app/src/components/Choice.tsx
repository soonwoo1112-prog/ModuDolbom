import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { hapticSelect } from '@/lib/haptics';
import { radius, spacing, useColors } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';
import { Tick } from './Tick';

/**
 * 고를 수 있는 면의 테두리. 두께가 바뀌어도 안의 글자가 움직이지 않게 늘 2px를 두고 색만 바꿔요.
 * 기본: 1px stroke-neutral-weak(바깥 1px는 투명) / 고름: 2px fg-neutral
 */
function useChoiceLook() {
  const c = useColors();
  return (on: boolean, pressed: boolean) => ({
    backgroundColor: pressed ? c.bgNeutralWeak : c.bgLayerDefault,
    borderColor: on ? c.fgNeutral : c.strokeNeutralWeak,
    borderWidth: on ? 2 : 1,
    margin: on ? 0 : 1,
  });
}

type CardProps = { icon: IconName; title: string; body: string; on: boolean; onPress: () => void };

/** 역할 고르기처럼 큰 선택지(components.md ChoiceCard). */
export function ChoiceCard({ icon, title, body, on, onPress }: CardProps) {
  const c = useColors();
  const look = useChoiceLook();
  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityState={{ checked: on }}
      accessibilityLabel={`${title}. ${body}`}
      scale={0.98}
      onPress={() => {
        hapticSelect();
        onPress();
      }}
      style={(pressed) => [styles.card, look(on, pressed)]}>
      <View style={[styles.cardIcon, { backgroundColor: c.bgNeutralWeak }]}>
        <Icon name={icon} />
      </View>
      <View style={styles.cardText}>
        <AppText variant="cardTitle">{title}</AppText>
        <AppText variant="detail" color="fgNeutralSubtle">
          {body}
        </AppText>
      </View>
      <Tick on={on} />
    </PressableScale>
  );
}

type RowProps = { value: string; note: string; on: boolean; onPress: () => void };

/** 산책 길이처럼 한 줄 선택지(components.md OptionRow). 값 칸은 64px로 고정해요. */
export function OptionRow({ value, note, on, onPress }: RowProps) {
  const look = useChoiceLook();
  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityState={{ checked: on }}
      accessibilityLabel={`${value}, ${note}`}
      scale={0.98}
      onPress={() => {
        hapticSelect();
        onPress();
      }}
      style={(pressed) => [styles.row, look(on, pressed)]}>
      <AppText variant="price" style={styles.rowValue}>
        {value}
      </AppText>
      <AppText variant="body" color="fgNeutralSubtle" style={styles.flex}>
        {note}
      </AppText>
      <Tick on={on} />
    </PressableScale>
  );
}

type SegItem = { id: string; label: string; note?: string };
type SegProps = { items: SegItem[]; value: string | null; onChange: (id: string) => void; label: string };

/** 몸 크기처럼 2~4개를 나란히(components.md Segmented). */
export function Segmented({ items, value, onChange, label }: SegProps) {
  const look = useChoiceLook();
  return (
    <View style={styles.seg} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {items.map((it) => {
        const on = value === it.id;
        return (
          <View key={it.id} style={styles.flex}>
            <PressableScale
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              accessibilityLabel={it.note ? `${it.label}, ${it.note}` : it.label}
              onPress={() => {
                hapticSelect();
                onChange(it.id);
              }}
              style={(pressed) => [styles.segItem, look(on, pressed)]}>
              <AppText variant="listTitle">{it.label}</AppText>
              {it.note ? (
                <AppText variant="tag" color="fgNeutralSubtle">
                  {it.note}
                </AppText>
              ) : null}
            </PressableScale>
          </View>
        );
      })}
    </View>
  );
}

/** 선택지 여러 개를 세로로 쌓는 묶음 */
export function ChoiceStack({ children, gap = 12, label }: { children: ReactNode; gap?: number; label: string }) {
  return (
    <View style={{ gap }} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.x4,
    minHeight: 88,
    paddingHorizontal: spacing.x5 - 2,
    paddingVertical: spacing.x5 - 2,
    borderRadius: radius.r4,
  },
  cardIcon: { width: 48, height: 48, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  cardText: { flex: 1, gap: spacing.x1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.x3,
    minHeight: 64,
    paddingHorizontal: spacing.x5 - 2,
    paddingVertical: spacing.x4 - 2,
    borderRadius: radius.r4,
  },
  rowValue: { width: 64 },
  seg: { flexDirection: 'row', gap: spacing.x2 },
  segItem: { height: 64, borderRadius: radius.r4, alignItems: 'center', justifyContent: 'center', gap: 2 },
});
