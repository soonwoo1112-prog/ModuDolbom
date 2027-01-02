# SocialLoginButton

카카오, Apple로 시작하는 큰 버튼과 네이버, 이메일 원형 버튼이에요.

> **이 문서를 읽고 나면**
> - 로그인 버튼의 순서, 색, 문구를 맞출 수 있어요.

```preview
<div style="display:grid;gap:12px">
  <button class="r-sso r-sso--kakao" type="button"><span class="r-sso__logo" aria-hidden="true">{{icon:message}}</span>카카오로 시작하기</button>
  <button class="r-sso r-sso--apple" type="button"><span class="r-sso__logo" aria-hidden="true"></span>Apple로 계속하기</button>
  <div style="display:flex;gap:12px;justify-content:center"><button type="button" aria-label="네이버로 시작하기" style="width:56px;height:56px;border:0;border-radius:9999px;background:#03c75a;color:#fff;font:800 20px/1 var(--font-sans)">N</button><button type="button" aria-label="이메일로 시작하기" style="width:56px;height:56px;border:0;border-radius:9999px;background:var(--bg-neutral-weak);display:grid;place-items:center">{{icon:mail}}</button></div>
</div>
```

미리보기의 카카오 말풍선과 네이버 N은 자리 표시예요. 실제 화면에는 각 회사가 준 로고 파일만 써요.

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 로그인, 가입 첫 화면 | 그 밖의 모든 버튼 → [Button](button.html) |

## 구조

1. 큰 버튼: 로고(왼쪽 20px) + 가운데 글자
2. 원형 버튼: 로고나 아이콘만

## 속성

| 종류 | 바탕 / 글자 | 문구 |
|---|---|---|
| 카카오 | #FEE500 / rgba(0,0,0,0.85) | 카카오로 시작하기 |
| Apple | `bg-neutral-solid` / `fg-on-neutral-solid` | Apple로 계속하기(iOS에서만 큰 버튼) |
| 네이버 | #03C75A 원형 | 읽히는 이름 "네이버로 시작하기" |
| 이메일 | `bg-neutral-weak` 원형 + mail 24px | 읽히는 이름 "이메일로 시작하기" |

회사 색은 그 회사가 정한 것이라 우리 토큰을 쓰지 않아요. 이 화면에서는 초록 버튼을 두지 않아요.

## 상태

| 상태 | 모습 |
|---|---|
| 누름 | 0.98배 + 바탕 4% 어둡게 |
| 불러오는 중 | 누른 버튼만 로고 자리에 도는 표시, 나머지 비활성 |
| 최근 로그인 | 그 버튼 위에 "최근에 카카오로 로그인했어요" 말풍선 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 큰 버튼 | 56px, `r4`, 가로 꽉 | `button-large` |
| 로고 | 20×20, 왼쪽 20px | |
| 글자 | 17/24 600 | `button-large` |
| 원형 | 56px | |
| 버튼 사이 | 12px | `x3` |

## 해요 / 하지 마요

```do 각 회사가 준 색과 로고
<button class="r-sso r-sso--kakao" type="button">카카오로 시작하기</button>
```

```dont 회사 로고를 직접 그리거나 색을 바꾸지 않아요
<button class="r-sso" type="button" style="background:var(--bg-brand-solid);color:#fff">카카오로 시작하기</button>
```

## 가져다 쓰기

**캔버스(웹):** `r-sso r-sso--kakao`, `r-sso r-sso--apple`, 로고 자리 `r-sso__logo`.

**앱(React Native):** `claude/app-release-pass`의 로그인 화면(`app/src/app/login.tsx`) 안 `SsoButton`, `RoundButton`.

## 쓰인 화면

- 로그인(`RLogin`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
