import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { size as sizes, useColors, type ColorName } from '@/theme';

/**
 * 디자인 시스템 아이콘(Lucide, ISC). 원본: design 브랜치 design/system/icons/*.svg
 * 24px 선 아이콘, 선 굵기 2. 글자 기호(‹ ✓ +)는 쓰지 않아요.
 */
const ICONS = {
  'chevron-left': [['p', 'm15 18-6-6 6-6']],
  'chevron-right': [['p', 'm9 18 6-6-6-6']],
  'chevron-down': [['p', 'm6 9 6 6 6-6']],
  check: [['p', 'M20 6 9 17l-5-5']],
  plus: [['p', 'M5 12h14'], ['p', 'M12 5v14']],
  minus: [['p', 'M5 12h14']],
  clock: [['c', '12 12 10'], ['p', 'M12 6v6l4 2']],
  x: [['p', 'M18 6 6 18'], ['p', 'm6 6 12 12']],
  camera: [
    ['p', 'M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z'],
    ['c', '12 13 3'],
  ],
  mail: [
    ['r', '2 4 20 16 2'],
    ['p', 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'],
  ],
  dog: [
    ['p', 'M11.25 16.25h1.5L12 17z'],
    ['p', 'M16 14v.5'],
    ['p', 'M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309'],
    ['p', 'M8 14v.5'],
    ['p', 'M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5'],
  ],
  paw: [
    ['c', '11 4 2'],
    ['c', '18 8 2'],
    ['c', '20 16 2'],
    ['p', 'M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z'],
  ],
  footprints: [
    ['p', 'M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z'],
    ['p', 'M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z'],
    ['p', 'M16 17h4'],
    ['p', 'M4 13h4'],
  ],
  bell: [
    ['p', 'M10.268 21a2 2 0 0 0 3.464 0'],
    ['p', 'M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326'],
  ],
  alert: [['c', '12 12 10'], ['p', 'M12 8v4'], ['p', 'M12 16h.01']],
  'map-pin': [
    ['p', 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'],
    ['c', '12 10 3'],
  ],
} as const;

export type IconName = keyof typeof ICONS;

type Props = {
  name: IconName;
  /** 기본 24(size.icon). 행 안 보조 아이콘은 20(size.iconSmall). */
  size?: number;
  color?: ColorName;
  /** 색을 직접 줄 때(사진 위 흰색 등). color보다 먼저 써요. */
  tint?: string;
  strokeWidth?: number;
};

export function Icon({ name, size = sizes.icon, color = 'fgNeutral', tint, strokeWidth = 2 }: Props) {
  const c = useColors();
  const stroke = tint ?? c[color];
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" accessible={false}>
      {ICONS[name].map(([kind, d], i) => {
        if (kind === 'p') return <Path key={i} d={d} />;
        const n = d.split(' ').map(Number);
        if (kind === 'c') return <Circle key={i} cx={n[0]} cy={n[1]} r={n[2]} />;
        return <Rect key={i} x={n[0]} y={n[1]} width={n[2]} height={n[3]} rx={n[4]} />;
      })}
    </Svg>
  );
}
