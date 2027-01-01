/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { changeBasePrice, changeDayHours, defaultSettings, hoursText, missing, payout, suggestPrices, toggleWeekday, toPayload, won } from '../src/lib/sitter-settings.ts';

const home = { road_address: '서울 서초구 신반포로 270', dong_code: '1165010700', dong_name: '반포동', complex_id: 'C1', building_name: '반포아파트', show_same_complex: false };

test('30분 가격으로 60분과 90분을 제안한다(500원 단위)', () => {
  assert.deepEqual(suggestPrices(15000), { price_60: 25500, price_90: 36000 });
  assert.deepEqual(suggestPrices(13000), { price_60: 22000, price_90: 31000 });
});

test('기본 가격을 바꾸면 제안을 따라가고, 직접 고친 가격은 그대로 둔다', () => {
  const s = changeBasePrice(defaultSettings, 16000);
  assert.deepEqual([s.price_30, s.price_60, s.price_90], [16000, 27000, 38500]);
  const t = changeBasePrice({ ...defaultSettings, price_60: 24000 }, 16000);
  assert.deepEqual([t.price_60, t.price_90], [24000, 38500]);
});

test('기본 가격은 8,000원부터 40,000원까지', () => {
  assert.equal(changeBasePrice(defaultSettings, 7000).price_30, 8000);
  assert.equal(changeBasePrice(defaultSettings, 41000).price_30, 40000);
});

test('베타는 수수료가 없어 보이는 가격과 받는 금액이 같다', () => {
  assert.deepEqual(payout(15000), { guardianPays: 15000, sitterGets: 15000 });
  assert.equal(won(25500), '25,500원');
});

test('요일을 켜면 지금 쓰는 시간대로 들어가고, 끄면 빠진다', () => {
  const on = toggleWeekday(defaultSettings, 6);
  assert.deepEqual(on.hours[6], defaultSettings.hours[1]);
  assert.equal(toggleWeekday(on, 6).hours[6], undefined);
});

test('시간은 30분씩, 1시간 이상, 오전 6시~오후 10시', () => {
  assert.deepEqual(changeDayHours([690, 870], 'start', 30), [720, 870]);
  assert.deepEqual(changeDayHours([810, 870], 'start', 30), [810, 870]);
  assert.deepEqual(changeDayHours([360, 870], 'start', -30), [360, 870]);
  assert.deepEqual(changeDayHours([690, 1320], 'end', 30), [690, 1320]);
  assert.equal(hoursText([690, 870]), '오전 11:30~오후 2:30');
});

test('무엇이 빠졌는지 말해 준다', () => {
  assert.equal(missing({ ...defaultSettings, home: null }), '사는 곳을 골라 주세요');
  assert.equal(missing({ ...defaultSettings, home, hours: {} }), '일하는 요일을 골라 주세요');
  assert.equal(missing({ ...defaultSettings, home, accepts_sizes: [] }), '받는 강아지 크기를 골라 주세요');
  assert.equal(missing({ ...defaultSettings, home }), null);
});

test('서버에 보내는 모양', () => {
  const p = toPayload({ ...defaultSettings, home, hours: { 1: [690, 870], 6: [600, 1140] } });
  assert.deepEqual(p.hours, [
    { weekday: 1, start_time: '11:30', end_time: '14:30' },
    { weekday: 6, start_time: '10:00', end_time: '19:00' },
  ]);
  assert.deepEqual(p.home, home);
});
