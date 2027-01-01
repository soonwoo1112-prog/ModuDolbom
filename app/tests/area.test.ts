/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isOpenDong, normalizeContact, searchDongs, withTopic } from '../src/lib/area.ts';

const names = (q: string) => searchDongs(q).map((d) => `${d.gu} ${d.name}`);

test('동 이름으로 찾는다', () => {
  assert.deepEqual(names('반포'), ['서초구 반포동', '서초구 잠원동']); // 반포3동은 잠원동이에요
  assert.equal(names('잠원동')[0], '서초구 잠원동');
});

test('행정동으로 찾아도 법정동이 나온다', () => {
  assert.deepEqual(names('반포1동'), ['서초구 반포동']);
  assert.deepEqual(names('반포본동'), ['서초구 반포동']);
});

test('구를 같이 적거나 띄어쓰기가 달라도 찾는다', () => {
  assert.deepEqual(names(' 서초구 반포동 '), ['서초구 반포동']);
  assert.deepEqual(names('서울 서초구 반포 1동'), ['서초구 반포동']);
});

test('이름이 같은 동은 구로 구분해서 모두 보여 준다', () => {
  assert.deepEqual(names('신사동').slice(0, 2).sort(), ['강남구 신사동', '은평구 신사동']);
});

test('빈 검색, 없는 동은 빈 목록', () => {
  assert.deepEqual(names('   '), []);
  assert.deepEqual(names('해운대'), []);
});

test('지금은 반포동만 열려 있다', () => {
  assert.equal(isOpenDong(searchDongs('반포1동')[0].code), true);
  assert.equal(isOpenDong(searchDongs('잠원동')[0].code), false);
});

test('연락처를 한 가지 모양으로 정리한다', () => {
  assert.equal(normalizeContact('010-1234-5678'), '01012345678');
  assert.equal(normalizeContact('+82 10 1234 5678'), '01012345678');
  assert.equal(normalizeContact(' Bori@Example.com '), 'bori@example.com');
});

test('잘못된 연락처는 null', () => {
  for (const v of ['', '010-1234', '02-123-4567', 'bori@', 'bori example.com', '보리']) assert.equal(normalizeContact(v), null, v);
});

test('받침에 맞춰 은/는을 붙인다', () => {
  assert.equal(withTopic('잠원동'), '잠원동은');
  assert.equal(withTopic('종로1가'), '종로1가는');
});
