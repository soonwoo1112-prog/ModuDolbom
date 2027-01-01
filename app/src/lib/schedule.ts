/**
 * 예약의 날짜와 시간 계산. 날짜는 'YYYY-MM-DD', 시간은 'HH:MM', 모두 한국 시간이에요.
 * 휴대폰의 시간대 설정과 상관없이 같은 결과가 나오게 UTC로만 계산해요.
 */
export type Schedule = {
  kind: 'once' | 'repeat';
  /** 한 번: 고른 날들 */
  days: string[];
  /** 반복: 요일(0=일요일) */
  weekdays: number[];
  start: string | null;
  end: string | null;
  noEnd: boolean;
};
export type Now = { day: string; minutes: number };

export const emptySchedule: Schedule = { kind: 'once', days: [], weekdays: [], start: null, end: null, noEnd: false };

/** 화면에 놓는 요일 순서: 월요일부터 */
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
export const WEEK_NAMES = ['일', '월', '화', '수', '목', '금', '토'];

const START_WITHIN_DAYS = 60;
const LEAD_MINUTES = 60;
const STEP = 15;
const DAY_MS = 86400000;

const ms = (day: string) => Date.parse(`${day}T00:00:00Z`);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const addDays = (day: string, n: number) => iso(ms(day) + n * DAY_MS);
const weekday = (day: string) => new Date(ms(day)).getUTCDay();
const month = (day: string) => Number(day.slice(5, 7));
const date = (day: string) => Number(day.slice(8, 10));
const short = (day: string) => `${month(day)}월 ${date(day)}일`;
const long = (day: string) => `${short(day)} (${WEEK_NAMES[weekday(day)]})`;
const pad = (n: number) => String(n).padStart(2, '0');

export function kstNow(at: Date = new Date()): Now {
  const kst = new Date(at.getTime() + 9 * 3600000);
  return { day: kst.toISOString().slice(0, 10), minutes: kst.getUTCHours() * 60 + kst.getUTCMinutes() };
}

/** 한 달의 달력 칸. 1일 앞의 빈칸은 null. m은 'YYYY-MM' */
export function monthCells(m: string): (string | null)[] {
  const first = `${m}-01`;
  const count = (ms(`${shiftMonth(m, 1)}-01`) - ms(first)) / DAY_MS;
  return [...Array(weekday(first)).fill(null), ...Array.from({ length: count }, (_, i) => addDays(first, i))];
}

export function shiftMonth(m: string, by: number): string {
  const n = Number(m.slice(0, 4)) * 12 + Number(m.slice(5, 7)) - 1 + by;
  return `${Math.floor(n / 12)}-${pad((n % 12) + 1)}`;
}

/** 오늘 고를 수 있는 가장 빠른 시간(분). 1440 이상이면 오늘은 끝났어요 */
const earliestToday = (now: Now) => Math.ceil((now.minutes + LEAD_MINUTES) / STEP) * STEP;
const toTime = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
const toMinutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

/** 반복에서 지금 누르는 날이 끝나는 날인지 */
const pickingEnd = (s: Schedule) => s.kind === 'repeat' && !s.noEnd && !!s.start && !s.end;

/** 지금 고를 수 있는 마지막 날 */
export function lastOpenDay(s: Schedule, now: Now): string {
  if (!pickingEnd(s) || !s.start) return addDays(now.day, START_WITHIN_DAYS);
  return `${Number(s.start.slice(0, 4)) + 1}${s.start.slice(4)}`.replace('-02-29', '-02-28');
}

export function isDayOpen(s: Schedule, day: string, now: Now): boolean {
  if (day < now.day || day > lastOpenDay(s, now)) return false;
  return day !== now.day || earliestToday(now) < 1440;
}

/** 달력에서 하루를 눌렀을 때 */
export function pickDay(s: Schedule, day: string): Schedule {
  if (s.kind === 'once') return { ...s, days: s.days.includes(day) ? s.days.filter((d) => d !== day) : [...s.days, day].sort() };
  if (pickingEnd(s) && s.start && day > s.start) return { ...s, end: day };
  return { ...s, start: day, end: null };
}

/** 산책하는 날들. 끝나는 날 없는 반복은 until까지만 세요 */
export function walkDays(s: Schedule, until?: string): string[] {
  if (s.kind === 'once') return s.days;
  const end = s.noEnd ? until : s.end;
  if (!s.start || !end) return [];
  const out: string[] = [];
  for (let d = s.start; d <= end; d = addDays(d, 1)) if (s.weekdays.includes(weekday(d))) out.push(d);
  return out;
}

export function isDateChosen(s: Schedule): boolean {
  if (s.kind === 'once') return s.days.length > 0;
  return s.weekdays.length > 0 && !!s.start && (s.noEnd || walkDays(s).length > 0);
}

/** 아직 고를 것이 남았을 때 버튼 자리에서 하는 말 */
export function dateGuide(s: Schedule): string {
  if (s.kind === 'once') return '산책할 날을 골라 주세요';
  if (!s.weekdays.length) return '산책하는 요일을 골라 주세요';
  if (!s.start) return '시작하는 날을 골라 주세요';
  if (!s.end) return '끝나는 날을 골라 주세요';
  return '이 기간에는 고른 요일이 없어요';
}

/** 달력 오른쪽 위의 안내 */
export function calendarHint(s: Schedule): string {
  if (s.kind === 'once') return s.days.length ? `${s.days.length}번 골랐어요` : '산책할 날을 모두 눌러요';
  if (!s.start) return '시작하는 날을 눌러요';
  if (s.noEnd) return '끝나는 날 없이 계속해요';
  return s.end ? `모두 ${walkDays(s).length}번 걸어요` : '끝나는 날을 눌러요';
}

const weekdayText = (s: Schedule) => `매주 ${WEEK_ORDER.filter((w) => s.weekdays.includes(w)).map((w) => WEEK_NAMES[w]).join(', ')}`;

export function dateText(s: Schedule, today: string): string {
  if (s.kind === 'repeat') {
    if (!s.start) return '';
    return `${weekdayText(s)}, ${short(s.start)}${s.noEnd || !s.end ? '부터 계속' : `~${s.end.slice(0, 7) === s.start.slice(0, 7) ? `${date(s.end)}일` : short(s.end)}, ${walkDays(s).length}번`}`;
  }
  if (s.days.length === 1) return long(s.days[0]) + (s.days[0] === today ? ', 오늘' : '');
  const names = s.days.map((d, i) => (i > 0 && d.slice(0, 7) === s.days[i - 1].slice(0, 7) ? `${date(d)}일` : short(d)));
  return `${names.join(', ')}, ${s.days.length}번`;
}

export function dateButton(s: Schedule): string {
  if (s.kind === 'repeat') return `${weekdayText(s)}, ${s.noEnd ? '계속' : `${walkDays(s).length}번`} 걷기`;
  return s.days.length === 1 ? `${long(s.days[0])}에 걷기` : `${s.days.length}번 걷기`;
}

/** 시간을 따로 정하는 단위. 한 번은 날짜, 반복은 요일('w1' = 월요일) */
export function dayKeys(s: Schedule): string[] {
  return s.kind === 'once' ? s.days : WEEK_ORDER.filter((w) => s.weekdays.includes(w)).map((w) => `w${w}`);
}

export function keyLabel(key: string): string {
  return key.startsWith('w') ? `매주 ${WEEK_NAMES[Number(key[1])]}요일` : long(key);
}

export function timeText(t: string): string {
  const h = Number(t.slice(0, 2));
  return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${t.slice(3)}`;
}

export function defaultTime(s: Schedule, now: Now): string {
  const noon = 12 * 60 + 30;
  return toTime(walkDays(s, now.day).includes(now.day) ? Math.min(Math.max(noon, earliestToday(now)), 1440 - STEP) : noon);
}

/** 고른 날짜와 시간으로 예약할 수 없으면 이유, 괜찮으면 null */
export function timeProblem(s: Schedule, timeOf: (key: string) => string, now: Now): string | null {
  const first = s.kind === 'once' ? s.days[0] : s.start;
  if (first && first < now.day) return '지난 날이 있어요. 날짜를 다시 골라 주세요';
  if (!walkDays(s, now.day).includes(now.day)) return null;
  const earliest = earliestToday(now);
  if (earliest >= 1440) return '오늘은 늦었어요. 날짜를 다시 골라 주세요';
  const key = s.kind === 'once' ? now.day : `w${weekday(now.day)}`;
  return toMinutes(timeOf(key)) < earliest ? `오늘은 ${timeText(toTime(earliest))}부터 고를 수 있어요` : null;
}
