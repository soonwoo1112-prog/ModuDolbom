/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parsePostcode } from '../src/lib/postcode.ts';

const apt = {
  address: '서울 서초구 신반포로 270', roadAddress: '서울 서초구 신반포로 270', autoRoadAddress: '', jibunAddress: '서울 서초구 반포동 1-1',
  bcode: '1165010700', bname: '반포동', buildingCode: '1165010700100010001000001', buildingName: '반포아파트', apartment: 'Y',
};

test('고른 주소에서 쓸 것만 꺼낸다', () => {
  assert.deepEqual(parsePostcode(JSON.stringify(apt)), {
    road: '서울 서초구 신반포로 270', dongCode: '1165010700', dongName: '반포동', complexId: '1165010700100010001000001', buildingName: '반포아파트',
  });
});

test('아파트가 아니면 단지 번호를 남기지 않는다', () => {
  const r = parsePostcode(JSON.stringify({ ...apt, apartment: 'N', buildingName: '' }));
  assert.equal(r?.complexId, null);
  assert.equal(r?.buildingName, null);
});

test('지번만 있으면 대응하는 도로명, 그것도 없으면 고른 주소', () => {
  assert.equal(parsePostcode(JSON.stringify({ ...apt, roadAddress: '', autoRoadAddress: '서울 서초구 A로 1' }))?.road, '서울 서초구 A로 1');
  assert.equal(parsePostcode(JSON.stringify({ ...apt, roadAddress: '', autoRoadAddress: '', address: '서울 서초구 반포동 1-1' }))?.road, '서울 서초구 반포동 1-1');
});

test('이상한 메시지는 무시한다', () => {
  for (const v of ['', 'null', '[]', '{}', '{"bcode":1}', 'hello']) assert.equal(parsePostcode(v), null, v);
});
