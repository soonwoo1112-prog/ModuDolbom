import { ActivityIndicator, Pressable, StyleSheet, type PressableProps } from 'react-native';

import { radius, size, useColors, type ColorName } from '@/theme';

import { AppText } from './AppText';

type Variant = 'brand' | 'neutral' | 'ghost';

type Props = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: Variant;
  loading?: boolean;
};

const looks: Record<Variant, { bg: ColorName; pressed: ColorName; fg: ColorName }> = {
  brand: { bg: 'bgBrandSolid', pressed: 'bgBrandSolidPressed', fg: 'fgOnBrandSolid' },
  neutral: { bg: 'bgNeutralWeak', pressed: 'bgNeutralWeakPressed', fg: 'fgNeutral' },
  ghost: { bg: 'bgLayerDefault', pressed: 'bgNeutralWeak', fg: 'fgNeutralMuted' },
};

/** 화면 아래 큰 버튼(52px). 색은 주 버튼만 숲 초록이에요. */
export function Button({ label, variant = 'brand', loading = false, disabled, ...rest }: Props) {
  const c = useColors();
  const look = looks[variant];
  const off = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!off, busy: loading }}
      disabled={off}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: off && variant === 'brand' ? c.bgDisabled : c[pressed ? look.pressed : look.bg] },
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={c[look.fg]} />
      ) : (
        <AppText variant="bodyStrong" color={off && variant === 'brand' ? 'fgDisabled' : look.fg}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: size.buttonLarge,
    borderRadius: radius.r3,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
