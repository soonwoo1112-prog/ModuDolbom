import { Platform, useColorScheme, type TextStyle } from 'react-native';

import { colors, typography, type ColorName, type TypographyName } from './tokens';

export { colors, radius, size, spacing, typography } from './tokens';
export type { ColorName, TypographyName } from './tokens';

export type Palette = { [K in ColorName]: string };

/** 지금 테마(라이트/다크)의 색. 디자인 시스템 이름 그대로 써요. 예: c.bgBrandSolid */
export function useColors(): Palette {
  const scheme = useColorScheme();
  return scheme === 'dark' ? colors.dark : colors.light;
}

/**
 * 글꼴.
 * 디자인 시스템은 제목·숫자에 SUIT(display), 본문에 기본 한글 산세리프(sans)를 써요.
 * SUIT는 아직 앱에 넣지 않았어요(woff2라 휴대폰에서 못 읽어요. otf/ttf로 넣을 예정).
 * 그 전까지는 둘 다 시스템 글꼴을 써요.
 */
const families = {
  display: Platform.select({ web: '"SUIT", system-ui, sans-serif', default: undefined }),
  sans: Platform.select({ web: 'system-ui, sans-serif', default: undefined }),
} as const;

/** 디자인 시스템 글자 스타일을 React Native 스타일로. 예: textStyle('screenTitle') */
export function textStyle(name: TypographyName): TextStyle {
  const t = typography[name];
  return {
    fontFamily: families[t.family],
    fontSize: t.fontSize,
    lineHeight: t.lineHeight,
    fontWeight: t.fontWeight,
    letterSpacing: t.letterSpacing,
  };
}
