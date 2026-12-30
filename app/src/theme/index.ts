import { useColorScheme, type TextStyle } from 'react-native';

import { fontForWeight } from './fonts';

import { colors, typography, type ColorName, type TypographyName } from './tokens';

export { colors, radius, size, spacing, typography } from './tokens';
export type { ColorName, TypographyName } from './tokens';
export { FONT_FILES, fontForWeight } from './fonts';

export type Palette = { [K in ColorName]: string };

/** 지금 테마(라이트/다크)의 색. 디자인 시스템 이름 그대로 써요. 예: c.bgBrandSolid */
export function useColors(): Palette {
  const scheme = useColorScheme();
  return scheme === 'dark' ? colors.dark : colors.light;
}

/** 디자인 시스템 글자 스타일을 React Native 스타일로. 예: textStyle('screenTitle') */
export function textStyle(name: TypographyName): TextStyle {
  const t = typography[name];
  return {
    // 굵기는 글꼴 파일로 정해요(fonts.ts). fontWeight를 같이 주면 iOS가 한 번 더 굵게 그려서 빼요.
    fontFamily: fontForWeight(t.fontWeight),
    fontSize: t.fontSize,
    lineHeight: t.lineHeight,
    letterSpacing: t.letterSpacing,
  };
}
