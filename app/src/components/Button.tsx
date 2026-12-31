import { ActivityIndicator, StyleSheet, View, type PressableProps } from 'react-native';

import { radius, size, spacing, useColors, type ColorName } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';

type Variant = 'brand' | 'neutral' | 'ghost';

type Props = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: Variant;
  /** large 56px(화면 아래 주요 버튼), medium 40px */
  size?: 'large' | 'medium';
  loading?: boolean;
  /** 글자 앞 아이콘(20px) */
  icon?: IconName;
};

const looks: Record<Variant, { bg: ColorName | 'transparent'; pressed: ColorName; fg: ColorName }> = {
  brand: { bg: 'bgBrandSolid', pressed: 'bgBrandSolidPressed', fg: 'fgOnBrandSolid' },
  neutral: { bg: 'bgNeutralWeak', pressed: 'bgNeutralWeakPressed', fg: 'fgNeutral' },
  ghost: { bg: 'transparent', pressed: 'bgTransparentPressed', fg: 'fgNeutralMuted' },
};

/**
 * 버튼(디자인 시스템 components.md Button). 한 화면에 초록(brand)은 하나.
 * 비활성은 처음부터 회색으로 놓지 말고, 고를 것이 남았으면 GuideButton을 써요.
 */
export function Button({ label, variant = 'brand', size: sz = 'large', loading = false, disabled, icon, ...rest }: Props) {
  const c = useColors();
  const look = looks[variant];
  const off = disabled || loading;
  const large = sz === 'large';
  const fg: ColorName = disabled ? 'fgDisabled' : look.fg;
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!off, busy: loading }}
      disabled={off}
      scale={0.98}
      style={(pressed) => [
        large ? styles.large : styles.medium,
        variant === 'ghost' && large && styles.ghostLarge,
        {
          backgroundColor: disabled
            ? variant === 'ghost'
              ? 'transparent'
              : c.bgDisabled
            : pressed
              ? c[look.pressed]
              : look.bg === 'transparent'
                ? 'transparent'
                : c[look.bg],
        },
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={c[look.fg]} />
      ) : (
        <View style={styles.row}>
          {icon ? <Icon name={icon} size={size.iconSmall} color={fg} /> : null}
          <AppText variant={large ? 'buttonLarge' : 'buttonMedium'} color={fg} numberOfLines={1}>
            {label}
          </AppText>
        </View>
      )}
    </PressableScale>
  );
}

/**
 * 고를 것이 남았을 때 큰 버튼 자리에서 할 일을 말해요(디자인 시스템 5-3 패턴).
 * 누를 수 없고, 고르면 이 자리에 brand Button을 놓아요.
 */
export function GuideButton({ label }: { label: string }) {
  const c = useColors();
  return (
    <View accessibilityRole="text" style={[styles.large, { backgroundColor: c.bgNeutralWeak }]}>
      <AppText variant="buttonLarge" color="fgNeutralSubtle" numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  large: {
    height: size.buttonLarge,
    borderRadius: radius.r4,
    paddingHorizontal: spacing.x5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostLarge: { height: 48 },
  medium: {
    height: size.buttonMedium,
    borderRadius: radius.r3,
    paddingHorizontal: spacing.x4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.x2 },
});
