import { SEOUL_DONGS } from '../data/seoul-dongs.ts';

export type Dong = {
  /** 법정동 코드 10자리 */
  code: string;
  gu: string;
  name: string;
};

/** 지금 열려 있는 동네의 법정동 코드. 새 동네를 열면 여기에 더해요. */
const OPEN_DONG_CODES = ['1165010700'];

const DONGS = SEOUL_DONGS.map(([code, gu, name, aliases]) => ({
  dong: { code, gu, name } as Dong,
  gu,
  names: [name, ...aliases.split(' ').filter(Boolean)],
}));

export const OPEN_DONGS: Dong[] = DONGS.filter((d) => OPEN_DONG_CODES.includes(d.dong.code)).map((d) => d.dong);

export function isOpenDong(code: string): boolean {
  return OPEN_DONG_CODES.includes(code);
}

/**
 * 동 이름으로 찾아요. 행정동(반포1동), 구를 같이 적은 것(서초구 반포동)도 돼요.
 * 이름이 그렇게 시작하는 동이 먼저, 법정동 이름이 맞는 것이 행정동 이름이 맞는 것보다 먼저 나와요.
 */
export function searchDongs(query: string, limit = 20): Dong[] {
  const q = query.replace(/\s/g, '').replace(/^서울(특별시|시)?/, '');
  if (!q) return [];
  const found: { dong: Dong; rank: number }[] = [];
  for (const d of DONGS) {
    const rest = q.startsWith(d.gu) ? q.slice(d.gu.length) : q;
    const at = d.names.findIndex((n) => n.startsWith(rest));
    if (at === 0) found.push({ dong: d.dong, rank: 0 });
    else if (at > 0) found.push({ dong: d.dong, rank: 1 });
    else if (d.names.some((n) => n.includes(rest))) found.push({ dong: d.dong, rank: 2 });
  }
  return found
    .sort((a, b) => a.rank - b.rank || a.dong.name.localeCompare(b.dong.name, 'ko'))
    .slice(0, limit)
    .map((f) => f.dong);
}

/** 휴대폰 번호는 숫자만, 이메일은 소문자로. 둘 다 아니면 null. 서버의 join_waitlist와 같은 규칙이에요. */
export function normalizeContact(value: string): string | null {
  const v = value.trim().toLowerCase();
  if (v.includes('@')) return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? v : null;
  const digits = v.replace(/[^0-9]/g, '').replace(/^820?/, '0');
  return /^01[016789][0-9]{7,8}$/.test(digits) ? digits : null;
}

/** 이름 뒤 은/는: 받침이 있으면 "은" */
export function withTopic(name: string): string {
  const code = name.charCodeAt(name.length - 1) - 0xac00;
  return name + (code >= 0 && code <= 11171 && code % 28 ? '은' : '는');
}
