/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { homeRoute } from '../src/lib/home-route.ts';

const signedIn = { signedIn: true, joined: true, hasDong: true };

test('로그인 전에는 동네, 그다음 로그인', () => {
  assert.equal(homeRoute({ signedIn: false, joined: false, hasDong: false, profile: null }), 'area');
  assert.equal(homeRoute({ signedIn: false, joined: false, hasDong: true, profile: null }), 'login');
});

test('가입 전이면 가입 화면', () => {
  assert.equal(homeRoute({ signedIn: true, joined: false, hasDong: true, profile: null }), 'onboarding');
});

test('가입을 마치면 역할에 맞는 탭으로 바로 간다', () => {
  assert.equal(homeRoute({ ...signedIn, profile: { is_guardian: true, is_sitter: false } }), 'guardian');
  assert.equal(homeRoute({ ...signedIn, profile: { is_guardian: false, is_sitter: true } }), 'sitter');
});

test('역할이 둘이거나 서버 없는 미리보기면 고르는 화면', () => {
  assert.equal(homeRoute({ ...signedIn, profile: { is_guardian: true, is_sitter: true } }), 'index');
  assert.equal(homeRoute({ ...signedIn, profile: null }), 'index');
});
