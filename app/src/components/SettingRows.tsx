import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { hapticSelect } from '@/lib/haptics';
import { radius, size, spacing, useColors } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';

/** 설정 화면의 묶음 제목과 내용 */
export function SettingGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.group}>
      <AppText variant="sectionTitle" accessibilityRole="header">
        {title}
      </AppText>
      {children}
    </View>
  );
}

function Label({ title, note }: { title: string; note?: string }) {
  return (
    <View style={styles.label}>
      <AppText variant="listTitle">{title}</AppText>
      {note ? (
        <AppText variant="detail" color="fgNeutralSubtle">
          {note}
        </AppText>
      ) : null}
    </View>
  );
}

/** 제목 아래에 고르는 것을 놓는 칸 */
export function SettingBlock({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <View style={styles.block}>
      <Label title={title} note={note} />
      {children}
    </View>
  );
}

export function SwitchRow({ title, note, value, onChange }: { title: string; note?: string; value: boolean; onChange: (v: boolean) => void }) {
  const c = useColors();
  return (
    <View style={styles.row}>
      <Label title={title} note={note} />
      <Switch
        accessibilityLabel={title}
        value={value}
        onValueChange={(v) => {
          hapticSelect();
          onChange(v);
        }}
        trackColor={{ true: c.bgBrandSolid, false: c.strokeNeutralWeak }}
      />
    </View>
  );
}

type StepperProps = { title: string; note?: string; text: string; onDown?: () => void; onUp?: () => void };

/** − 값 +. 더 못 가면 onDown, onUp을 비워요 */
export function StepperRow({ title, note, text, onDown, onUp }: StepperProps) {
  return (
    <View style={styles.row}>
      <Label title={title} note={note} />
      <View style={styles.stepper}>
        <StepButton icon="minus" label={`${title} 줄이기`} onPress={onDown} />
        <AppText variant="listTitle" style={styles.value} accessibilityLiveRegion="polite">
          {text}
        </AppText>
        <StepButton icon="plus" label={`${title} 늘리기`} onPress={onUp} />
      </View>
    </View>
  );
}

function StepButton({ icon, label, onPress }: { icon: 'minus' | 'plus'; label: string; onPress?: () => void }) {
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      hitSlop={4}
      onPress={() => {
        hapticSelect();
        onPress?.();
      }}
      style={({ pressed }) => [styles.step, { backgroundColor: pressed ? c.bgNeutralWeakPressed : c.bgNeutralWeak }]}>
      <Icon name={icon} size={18} color={onPress ? 'fgNeutral' : 'fgDisabled'} />
    </Pressable>
  );
}

/** 더보기의 한 줄: 누르면 다른 화면으로 */
export function LinkRow({ title, note, onPress }: { title: string; note?: string; onPress: () => void }) {
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={note ? `${title}, ${note}` : title}
      onPress={onPress}
      style={({ pressed }) => [styles.link, { backgroundColor: pressed ? c.bgNeutralWeak : c.bgLayerBasement }]}>
      <Label title={title} note={note} />
      <Icon name="chevron-right" size={size.iconSmall} color="fgNeutralSubtle" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.x5 },
  label: { flex: 1, gap: 2 },
  block: { gap: spacing.x3 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.x3, minHeight: 44 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.x1 },
  value: { minWidth: 84, textAlign: 'center', fontVariant: ['tabular-nums'] },
  step: { width: 36, height: 36, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  link: { flexDirection: 'row', alignItems: 'center', gap: spacing.x3, minHeight: 64, borderRadius: radius.r4, paddingHorizontal: spacing.x4, paddingVertical: spacing.x3 },
});
