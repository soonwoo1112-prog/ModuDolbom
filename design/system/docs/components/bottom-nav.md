# BottomNav

앱 아래의 탭 다섯 개예요. 어느 화면에서든 큰 갈래 사이를 옮겨 다녀요.

> **이 문서를 읽고 나면**
> - 보호자와 시터의 탭 구성을 알 수 있어요.
> - 지금 탭을 어떻게 보여 주는지 알 수 있어요.

```preview
<div style="margin:-24px -20px"><nav class="r-tabbar" style="margin-bottom:0" aria-label="탭">
  <a class="r-tab" href="#" aria-current="page">{{icon:paw}}<span>예약</span></a>
  <a class="r-tab" href="#">{{icon:message}}<span>채팅</span></a>
  <a class="r-tab" href="#">{{icon:users}}<span>소셜</span></a>
  <a class="r-tab" href="#">{{icon:calendar}}<span>캘린더</span></a>
  <a class="r-tab" href="#">{{icon:menu}}<span>더보기</span></a>
</nav></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 탭 첫 화면(루트 탭 화면) | 그 아래 화면(상세, 질문) → 탭을 숨기고 [TopNav](top-nav.html)의 뒤로 가기 |
| | 한 화면 안의 내용 바꾸기 → [Tabs](tabs.html) |

## 구조

1. 바: 화면 아래, 아래 안전 영역 포함
2. 탭 다섯: 아이콘 + 글자
3. 알림 수(선택): 아이콘 오른쪽 위

## 속성

| 사람 | 탭 |
|---|---|
| 보호자 | 예약(첫 화면) / 채팅 / 소셜 / 캘린더 / 더보기 |
| 시터 | 오늘(첫 화면) / 채팅 / 소셜 / 캘린더 / 더보기 |

## 상태

| 상태 | 모습 |
|---|---|
| 지금 탭 | 아이콘과 글자 `fg-neutral`, 글자 700 |
| 나머지 | `fg-neutral-subtle`, 글자 500 |
| 누름 | `bg-transparent-pressed` |

지금 탭은 검정이에요. 초록으로 칠하지 않아요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 높이 | 56px + 아래 안전 영역 | `bottom-navigation` |
| 아이콘 | 24px | `icon` |
| 아이콘 → 글자 | 2px | |
| 글자 | 12/16 | `tag` |
| 위 경계 | 1px `stroke-neutral-subtle` | |

## 해요 / 하지 마요

```do 지금 탭은 검정 굵게
<div style="margin:-24px -20px"><nav class="r-tabbar" style="margin-bottom:0"><a class="r-tab" href="#" aria-current="page">{{icon:paw}}<span>예약</span></a><a class="r-tab" href="#">{{icon:message}}<span>채팅</span></a><a class="r-tab" href="#">{{icon:users}}<span>소셜</span></a></nav></div>
```

```dont 지금 탭을 초록으로 칠하지 않아요
<div style="margin:-24px -20px"><nav class="r-tabbar" style="margin-bottom:0"><a class="r-tab" href="#" style="color:var(--fg-brand);font-weight:700">{{icon:paw}}<span>예약</span></a><a class="r-tab" href="#">{{icon:message}}<span>채팅</span></a><a class="r-tab" href="#">{{icon:users}}<span>소셜</span></a></nav></div>
```

## 가져다 쓰기

**캔버스(웹):** 페이지 4는 `r-tabbar` + `r-tab`(`aria-current="page"`). 예전 화면은 떠 있는 유리 알약 `md-bottomnav` + `md-tab`.

**앱(React Native):** `app/src/components/tabs/`(expo-router 탭).

**맞출 것:** 예전 화면의 떠 있는 유리 탭 바(`md-bottomnav`)와 페이지 4의 평평한 탭 바(`r-tabbar`) 중 하나로 정해야 해요. 6단계에서 정해요.

## 쓰인 화면

- 예약 홈(`RHome`), 소셜(`RSocial`), 모든 루트 탭 화면

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
- 2027-01-01 · 예전 화면의 지금 탭을 초록에서 검정으로
