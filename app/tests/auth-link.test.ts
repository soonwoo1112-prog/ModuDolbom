/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { tokenFromEmailLink } from '../src/lib/auth-link.ts';

const link = 'https://abc.supabase.co/auth/v1/verify?token=pkce_12ab34&type=magiclink&redirect_to=exp://172.30.1.26:8081/--/auth/callback';

test('메일 링크에서 로그인 토큰을 꺼낸다', () => {
  assert.equal(tokenFromEmailLink(link), 'pkce_12ab34');
  assert.equal(tokenFromEmailLink(`  ${link}\n`), 'pkce_12ab34');
  assert.equal(tokenFromEmailLink(link.replaceAll('&', '&amp;')), 'pkce_12ab34');
});

test('Gmail이 감싼 링크도 된다', () => {
  assert.equal(tokenFromEmailLink(`https://www.google.com/url?q=${encodeURIComponent(link)}&source=gmail`), 'pkce_12ab34');
});

test('로그인 링크가 아니면 null', () => {
  for (const v of ['', '안녕', 'https://example.com/?token=abc', 'https://abc.supabase.co/auth/v1/verify?type=magiclink']) {
    assert.equal(tokenFromEmailLink(v), null, v);
  }
});
