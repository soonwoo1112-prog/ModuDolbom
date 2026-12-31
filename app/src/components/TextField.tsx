import { useState } from 'react';
import { Platform, Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { radius, size, spacing, textStyle, useColors } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';

type Props = TextInputProps & {
  label: string;
  /** 이름 뒤에 회색 "선택" */
  optional?: boolean;
  /** 아래 회색 안내 */
  help?: string | null;
  /** 아래 빨간 오류. help보다 먼저 보여요 */
  error?: string | null;
};

/**
 * 입력창(components.md TextField). 52px, 모서리 16.
 * 기본은 옅은 회색 바탕, 포커스는 흰 바탕에 2px fg-neutral 테두리(초록 아님), 오류는 2px 빨간 테두리.
 */
export function TextField({ label, optional, help, error, style, onFocus, onBlur, multiline, value, onChangeText, editable = true, ...rest }: Props) {
  const c = useColors();
  const [focused, setFocused] = useState(false);
  const ring = error ? c.strokeCriticalSolid : focused ? c.fgNeutral : 'transparent';
  const bg = !editable ? c.bgDisabled : focused || error ? c.bgLayerDefault : c.bgNeutralWeak;
  const canClear = editable && !multiline && !!value && focused;
  return (
    <View style={styles.wrap}>
      <AppText variant="label" color="fgNeutralMuted">
        {label}
        {optional ? (
          <AppText variant="label" color="fgNeutralSubtle">
            {'  선택'}
          </AppText>
        ) : null}
      </AppText>
      <View style={[styles.box, multiline && styles.area, { backgroundColor: bg, borderColor: ring }]}>
        <TextInput
          accessibilityLabel={optional ? `${label}, 선택` : label}
          placeholderTextColor={c.fgPlaceholder}
          editable={editable}
          multiline={multiline}
          value={value}
          onChangeText={onChangeText}
          style={[styles.input, multiline && styles.areaInput, textStyle('body'), { color: editable ? c.fgNeutral : c.fgDisabled }, style]}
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
        {canClear ? (
          <Pressable accessibilityRole="button" accessibilityLabel={`${label} 지우기`} hitSlop={12} onPress={() => onChangeText?.('')} style={styles.clear}>
            <Icon name="x" size={size.iconSmall} color="fgNeutralSubtle" />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <View style={styles.msg} accessibilityLiveRegion="polite">
          <Icon name="alert" size={16} color="fgCritical" />
          <AppText variant="detail" color="fgCritical" style={styles.flex}>
            {error}
          </AppText>
        </View>
      ) : help ? (
        <AppText variant="detail" color="fgNeutralSubtle">
          {help}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  wrap: { gap: spacing.x2 },
  box: {
    minHeight: size.inputLarge,
    borderRadius: radius.r4,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.x4 - 2,
  },
  area: { minHeight: 120, alignItems: 'flex-start', paddingVertical: spacing.x4 - 2 },
  input: {
    flex: 1,
    minHeight: size.inputLarge - 4,
    padding: 0,
    // 웹 브라우저가 덧그리는 테두리를 끄고, 위에서 정한 테두리만 보여요
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null),
  },
  areaInput: { minHeight: 88, textAlignVertical: 'top' },
  clear: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', marginRight: -4 },
  msg: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.x1, paddingTop: 1 },
});
