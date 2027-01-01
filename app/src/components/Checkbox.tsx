import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { hapticSelect } from '@/lib/haptics';
import { size, spacing, useColors } from '@/theme';

import { Icon } from './Icon';

type Props = { on: boolean; onChange: (on: boolean) => void; label: string; children: ReactNode };

/** 약관 동의 같은 체크박스(components.md Tick의 체크박스): 모서리 6의 사각형, 켜지면 초록. */
export function Checkbox({ on, onChange, label, children }: Props) {
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      accessibilityLabel={label}
      onPress={() => {
        hapticSelect();
        onChange(!on);
      }}
      style={styles.row}>
      <View style={[styles.box, { backgroundColor: on ? c.bgBrandSolid : 'transparent', borderColor: on ? c.bgBrandSolid : c.strokeNeutralSolid }]}>
        {on ? <Icon name="check" size={14} strokeWidth={3} color="fgOnBrandSolid" /> : null}
      </View>
      <View style={styles.text}>{children}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.x3, minHeight: 44 },
  box: { width: size.tick, height: size.tick, borderRadius: 6, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: spacing.x1 },
});
