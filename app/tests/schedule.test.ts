/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  dateButton, dateGuide, dateText, dayKeys, defaultTime, emptySchedule, isDateChosen, isDayOpen, keyLabel, kstNow, monthCells,
  pickDay, shiftMonth, timeProblem, timeText, walkDays, type Schedule,
} from '../src/lib/schedule.ts';

// 2027-01-02는 토요일
const now = { day: '2027-01-02', minutes: 13 * 60 + 5 };
const once = (...days: string[]): Schedule => ({ ...emptySchedule, days });
const repeat = (p: Partial<Schedule>): Schedule => ({ ...emptySchedule, kind: 'repeat', ...p });

test('한국 시간으로 오늘을 정한다', () => {
  assert.deepEqual(kstNow(new Date('2027-01-01T15:30:00Z')), { day: '2027-01-02', minutes: 30 });
  assert.deepEqual(kstNow(new Date('2027-01-01T14:59:00Z')), { day: '2027-01-01', minutes: 23 * 60 + 59 });
});

test('달력 칸: 첫 주의 빈칸과 날짜 수', () => {
  const jan = monthCells('2027-01');
  assert.equal(jan.findIndex((d) => d !== null), 5); // 1월 1일은 금요일
  assert.equal(jan.filter(Boolean).length, 31);
  assert.equal(monthCells('2028-02').filter(Boolean).length, 29);
  assert.equal(shiftMonth('2027-12', 1), '2028-01');
  assert.equal(shiftMonth('2027-01', -1), '2026-12');
});

test('지난 날과 60일 뒤는 못 고른다. 늦은 밤에는 오늘도 못 고른다', () => {
  assert.equal(isDayOpen(emptySchedule, '2027-01-01', now), false);
  assert.equal(isDayOpen(emptySchedule, '2027-01-02', now), true);
  assert.equal(isDayOpen(emptySchedule, '2027-03-03', now), true);
  assert.equal(isDayOpen(emptySchedule, '2027-03-04', now), false);
  assert.equal(isDayOpen(emptySchedule, '2027-01-02', { ...now, minutes: 22 * 60 + 46 }), false);
});

test('한 번: 누르면 고르고 다시 누르면 빠진다', () => {
  let s = pickDay(emptySchedule, '2027-01-09');
  s = pickDay(s, '2027-01-04');
  assert.deepEqual(walkDays(s), ['2027-01-04', '2027-01-09']);
  assert.deepEqual(walkDays(pickDay(s, '2027-01-04')), ['2027-01-09']);
});

test('한 번: 문구', () => {
  assert.equal(dateText(once('2027-01-02'), now.day), '1월 2일 (토), 오늘');
  assert.equal(dateText(once('2027-01-04', '2027-01-09', '2027-02-01'), now.day), '1월 4일, 9일, 2월 1일, 3번');
  assert.equal(dateButton(once('2027-01-04')), '1월 4일 (월)에 걷기');
  assert.equal(dateButton(once('2027-01-04', '2027-01-09')), '2번 걷기');
  assert.equal(dateGuide(emptySchedule), '산책할 날을 골라 주세요');
});

test('반복: 요일과 기간으로 산책하는 날을 센다', () => {
  let s = repeat({ weekdays: [1, 3] });
  assert.equal(dateGuide(s), '시작하는 날을 골라 주세요');
  s = pickDay(s, '2027-01-04');
  assert.equal(dateGuide(s), '끝나는 날을 골라 주세요');
  assert.equal(isDateChosen(s), false);
  s = pickDay(s, '2027-01-13');
  assert.deepEqual(walkDays(s), ['2027-01-04', '2027-01-06', '2027-01-11', '2027-01-13']);
  assert.equal(dateText(s, now.day), '매주 월, 수, 1월 4일~13일, 4번');
  assert.equal(dateButton(s), '매주 월, 수, 4번 걷기');
  assert.equal(dateText({ ...s, end: '2027-02-03' }, now.day), '매주 월, 수, 1월 4일~2월 3일, 10번');
  // 끝나는 날까지 고른 뒤 다시 누르면 새로 시작
  s = pickDay(s, '2027-01-20');
  assert.deepEqual([s.start, s.end], ['2027-01-20', null]);
  // 시작보다 앞을 누르면 시작을 옮긴다
  assert.deepEqual([pickDay(s, '2027-01-10').start, pickDay(s, '2027-01-10').end], ['2027-01-10', null]);
});

test('반복: 끝나는 날 없이', () => {
  const s = repeat({ weekdays: [0, 6], start: '2027-01-03', noEnd: true });
  assert.equal(isDateChosen(s), true);
  assert.equal(dateText(s, now.day), '매주 토, 일, 1월 3일부터 계속');
  assert.equal(dateButton(s), '매주 토, 일, 계속 걷기');
});

test('반복: 기간 안에 그 요일이 없으면 고른 게 아니다', () => {
  const s = repeat({ weekdays: [0], start: '2027-01-04', end: '2027-01-06' });
  assert.equal(isDateChosen(s), false);
  assert.equal(dateGuide(s), '이 기간에는 고른 요일이 없어요');
});

test('반복: 끝나는 날은 시작한 날부터 1년 안', () => {
  const s = repeat({ weekdays: [1], start: '2027-02-01' });
  assert.equal(isDayOpen(s, '2028-02-01', now), true);
  assert.equal(isDayOpen(s, '2028-02-02', now), false);
  assert.equal(isDayOpen(repeat({ weekdays: [1] }), '2027-04-01', now), false); // 시작은 60일 안
});

test('시간을 정하는 단위: 한 번은 날짜마다, 반복은 요일마다', () => {
  assert.deepEqual(dayKeys(once('2027-01-04', '2027-01-09')), ['2027-01-04', '2027-01-09']);
  assert.deepEqual(dayKeys(repeat({ weekdays: [0, 3, 1] })), ['w1', 'w3', 'w0']);
  assert.equal(keyLabel('2027-01-04'), '1월 4일 (월)');
  assert.equal(keyLabel('w0'), '매주 일요일');
});

test('시간 글자', () => {
  assert.equal(timeText('00:15'), '오전 12:15');
  assert.equal(timeText('12:30'), '오후 12:30');
  assert.equal(timeText('23:00'), '오후 11:00');
});

test('오늘 산책은 1시간 뒤부터', () => {
  const at = (t: string) => () => t;
  assert.equal(timeProblem(once('2027-01-02'), at('14:00'), now), '오늘은 오후 2:15부터 고를 수 있어요');
  assert.equal(timeProblem(once('2027-01-02'), at('14:15'), now), null);
  assert.equal(timeProblem(once('2027-01-04'), at('06:00'), now), null);
  assert.equal(timeProblem(repeat({ weekdays: [6], start: '2027-01-02', noEnd: true }), at('09:00'), now), '오늘은 오후 2:15부터 고를 수 있어요');
  assert.equal(timeProblem(repeat({ weekdays: [1], start: '2027-01-02', noEnd: true }), at('09:00'), now), null);
  // 날짜마다 다를 때는 오늘 것만 본다
  assert.equal(timeProblem(once('2027-01-02', '2027-01-04'), (k) => (k === '2027-01-02' ? '18:00' : '06:00'), now), null);
});

test('자정을 넘기면 지난 날이 된 예약을 알려 준다', () => {
  assert.equal(timeProblem(once('2027-01-01'), () => '18:00', now), '지난 날이 있어요. 날짜를 다시 골라 주세요');
  assert.equal(timeProblem(repeat({ weekdays: [1], start: '2027-01-01', noEnd: true }), () => '18:00', now), '지난 날이 있어요. 날짜를 다시 골라 주세요');
});

test('처음 시간은 오후 12:30, 오늘인데 지났으면 고를 수 있는 가장 빠른 시간', () => {
  assert.equal(defaultTime(once('2027-01-04'), now), '12:30');
  assert.equal(defaultTime(once('2027-01-02'), now), '14:15');
});
