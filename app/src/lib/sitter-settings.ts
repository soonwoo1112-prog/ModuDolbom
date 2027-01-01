/** 시터 서비스 설정의 값과 계산. 저장은 서버의 save_sitter_settings가 같은 규칙으로 한 번 더 확인해요. */
type Size = 'small' | 'medium' | 'large';
/** [시작, 끝] 분. 오전 11:30 = 690 */
export type Range = [number, number];

export type SitterHome = {
  road_address: string;
  dong_code: string;
  dong_name: string;
  complex_id: string | null;
  building_name: string | null;
  show_same_complex: boolean;
};

export type SitterSettings = {
  intro_line: string;
  price_30: number;
  price_60: number;
  price_90: number;
  booking_deadline_days: number;
  free_cancel_days: number;
  is_visible: boolean;
  accepts_repeat: boolean;
  accepts_two: boolean;
  accepts_sizes: Size[];
  max_walks_per_day: number;
  /** 요일(0=일요일)마다 일하는 시간. 없으면 쉬는 요일 */
  hours: Partial<Record<number, Range>>;
  home: SitterHome | null;
};

export const PRICE = { min: 8000, max: 40000, step: 1000 };
export const OPEN_RANGE: Range = [360, 1320];
/** 베타 동안 수수료 0%(docs/business/revenue-model.md). 보호자 이용료와 시터 수수료 */
const FEE = { guardian: 0, sitter: 0 };

const to500 = (n: number) => Math.round(n / 500) * 500;
export const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

export function suggestPrices(base: number) {
  return { price_60: to500(base * 1.7), price_90: to500(base * 2.4) };
}

export function payout(price: number) {
  return { guardianPays: Math.round(price * (1 + FEE.guardian)), sitterGets: Math.round(price * (1 - FEE.sitter)) };
}

export const defaultSettings: SitterSettings = {
  intro_line: '',
  price_30: 15000,
  ...suggestPrices(15000),
  booking_deadline_days: 1,
  free_cancel_days: 2,
  is_visible: true,
  accepts_repeat: true,
  accepts_two: true,
  accepts_sizes: ['small', 'medium'],
  max_walks_per_day: 3,
  hours: { 1: [690, 870], 2: [690, 870], 3: [690, 870], 4: [690, 870], 5: [690, 870] },
  home: null,
};

/** 30분 가격을 바꿔요. 제안 그대로 쓰던 60분, 90분은 같이 바뀌고 직접 고친 것은 그대로예요 */
export function changeBasePrice(s: SitterSettings, next: number): SitterSettings {
  const price_30 = Math.max(PRICE.min, Math.min(PRICE.max, next));
  const before = suggestPrices(s.price_30);
  const after = suggestPrices(price_30);
  return {
    ...s,
    price_30,
    price_60: s.price_60 === before.price_60 ? after.price_60 : s.price_60,
    price_90: s.price_90 === before.price_90 ? after.price_90 : s.price_90,
  };
}

export const workDays = (s: SitterSettings) => [1, 2, 3, 4, 5, 6, 0].filter((d) => s.hours[d]);

export function toggleWeekday(s: SitterSettings, day: number): SitterSettings {
  const hours = { ...s.hours };
  if (hours[day]) delete hours[day];
  else hours[day] = s.hours[workDays(s)[0]] ?? [690, 870];
  return { ...s, hours };
}

export function changeDayHours([start, end]: Range, side: 'start' | 'end', by: number): Range {
  return side === 'start'
    ? [Math.max(OPEN_RANGE[0], Math.min(start + by, end - 60)), end]
    : [start, Math.min(OPEN_RANGE[1], Math.max(end + by, start + 60))];
}

export function minutesText(m: number): string {
  const h = Math.floor(m / 60);
  return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(m % 60).padStart(2, '0')}`;
}
export const hoursText = ([start, end]: Range) => `${minutesText(start)}~${minutesText(end)}`;

/** 저장하기 전에 아직 정하지 않은 것 */
export function missing(s: SitterSettings): string | null {
  if (!workDays(s).length) return '일하는 요일을 골라 주세요';
  if (!s.accepts_sizes.length) return '받는 강아지 크기를 골라 주세요';
  if (!s.home) return '사는 곳을 골라 주세요';
  return null;
}

const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export const toMinutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

export function toPayload(s: SitterSettings) {
  const { hours, ...rest } = s;
  return {
    ...rest,
    hours: Object.entries(hours).flatMap(([day, r]) => (r ? [{ weekday: Number(day), start_time: clock(r[0]), end_time: clock(r[1]) }] : [])),
  };
}
