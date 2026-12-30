import { Text, type TextProps } from 'react-native';

import { textStyle, useColors, type ColorName, type TypographyName } from '@/theme';

type Props = TextProps & {
  /** 디자인 시스템 글자 스타일. 기본은 body. */
  variant?: TypographyName;
  /** 디자인 시스템 글자 색. 기본은 fgNeutral. */
  color?: ColorName;
};

/** 앱의 모든 글자는 이 컴포넌트로 써요. 글꼴과 색이 디자인 시스템을 따라가요. */
export function AppText({ variant = 'body', color = 'fgNeutral', style, ...rest }: Props) {
  const c = useColors();
  return <Text style={[textStyle(variant), { color: c[color] }, style]} {...rest} />;
}
