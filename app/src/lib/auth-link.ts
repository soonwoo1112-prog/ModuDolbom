/** 메일의 로그인 링크(…/auth/v1/verify?token=…)에서 토큰만 꺼내요. 로그인 링크가 아니면 null */
export function tokenFromEmailLink(input: string): string | null {
  let text = input.trim().replaceAll('&amp;', '&');
  // Gmail에서 복사하면 https://www.google.com/url?q=(진짜 링크)로 감싸질 때가 있어요
  const wrapped = /^https:\/\/www\.google\.com\/url\?(?:.*&)?q=([^&]+)/.exec(text);
  if (wrapped) text = decodeURIComponent(wrapped[1]);
  return /^https:\/\/[^/]+\/auth\/v1\/verify\?(?:.*&)?token=([\w-]+)/.exec(text)?.[1] ?? null;
}
