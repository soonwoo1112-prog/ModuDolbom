// 디자인 시스템 토큰(design 브랜치의 design/system/tokens.json)을 앱에서 쓰는 TypeScript로 바꿔요.
//
// 쓰는 법:
//   git show origin/design:design/system/tokens.json > src/theme/tokens.source.json
//   npm run gen:tokens
//
// 휴대폰 앱은 oklch 색을 그대로 못 쓰므로 sRGB hex로 바꿔요.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '../src/theme/tokens.source.json');
const out = join(here, '../src/theme/tokens.ts');
const tokens = JSON.parse(readFileSync(src, 'utf8'));

function oklchToHex(value) {
  const m = /^oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*\)$/.exec(value.trim());
  if (!m) return value.trim(); // hex, rgba 등은 그대로
  const L = Number(m[1]) / 100;
  const C = Number(m[2]);
  const h = (Number(m[3]) * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s,
  ];
  return (
    '#' +
    rgb
      .map((x) => {
        const c = Math.min(1, Math.max(0, x));
        const g = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
        return Math.round(g * 255).toString(16).padStart(2, '0').toUpperCase();
      })
      .join('')
  );
}

// 하이픈만 낙타 표기로 바꿔요. 밑줄은 소수점 뜻이라(x1_5 = 1.5배) 그대로 둬요.
const camel = (name) => name.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const px = (v) => Number(String(v).replace('px', ''));

const light = {};
const dark = {};
for (const t of tokens.color.tokens) {
  light[camel(t.name)] = oklchToHex(t.value.light);
  dark[camel(t.name)] = oklchToHex(t.value.dark);
}

const typography = {};
for (const group of tokens.type.groups) {
  for (const s of group.styles) {
    const ls = /자간\s*(-?[\d.]+)px/.exec(s.usage ?? '');
    typography[camel(s.name)] = {
      family: group.family,
      fontSize: px(s.fontSize),
      lineHeight: px(s.lineHeight),
      fontWeight: String(s.fontWeight),
      letterSpacing: ls ? Number(ls[1]) : 0,
    };
  }
}

const table = (list) => Object.fromEntries(list.map((t) => [camel(t.name), px(t.value)]));

const body = `// 자동 생성 파일이에요. 직접 고치지 말고 scripts/gen-tokens.mjs를 실행하세요.
// 원본: design 브랜치 design/system/tokens.json (${tokens.name} v${tokens.version})

export const colors = ${JSON.stringify({ light, dark }, null, 2)} as const;

export type ColorName = keyof typeof colors.light;

export const typography = ${JSON.stringify(typography, null, 2)} as const;

export type TypographyName = keyof typeof typography;

export const spacing = ${JSON.stringify(table(tokens.spacing.tokens), null, 2)} as const;

export const radius = ${JSON.stringify(table(tokens.radius.tokens), null, 2)} as const;

export const size = ${JSON.stringify(table(tokens.size.tokens), null, 2)} as const;
`;
writeFileSync(out, body);
console.log(`tokens.ts: 색 ${Object.keys(light).length}개, 글자 ${Object.keys(typography).length}개`);
