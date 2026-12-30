import { useState } from 'react';
import { Platform, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { radius, size, spacing, textStyle, useColors } from '@/theme';

import { AppText } from './AppText';

type Props = TextInputProps & {
  label: string;
  /** 입력 아래 빨간 안내 */
  error?: string | null;
};

/** 큰 입력창(52px). 고른 동안 테두리가 숲 초록이 돼요. */
export function TextField({ label, error, style, onFocus, onBlur, ...rest }: Props) {
  const c = useColors();
  const [focused, setFocused] = useState(false);
  const border = error ? c.strokeCriticalSolid : focused ? c.strokeBrandSolid : c.strokeNeutralWeak;
  return (
    <View style={styles.wrap}>
      <AppText variant="label" color="fgNeutralMuted">
        {label}
      </AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={c.fgPlaceholder}
        style={[styles.input, textStyle('body'), { color: c.fgNeutral, borderColor: border }, style]}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        {...rest}
      />
      {error ? (
        <AppText variant="detail" color="fgCritical" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.x1_5 },
  input: {
    height: size.inputLarge,
    borderRadius: radius.r3,
    borderWidth: 1,
    paddingHorizontal: spacing.x4,
    // 웹 브라우저가 덧그리는 검은 테두리를 끄고, 위에서 정한 숲 초록 테두리만 보여요
    // (outlineStyle 'none'은 웹에서만 쓰는 값이라 React Native 타입에 없어요)
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null),
  },
});
