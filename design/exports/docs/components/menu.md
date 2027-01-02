# Menu

더보기(점 셋)를 누르면 열리는 행동 목록이에요. 모두돌봄은 메뉴를 아래에서 올라오는 시트로 열어요.

> **이 문서를 읽고 나면**
> - 더보기 메뉴에 무엇을 어떤 순서로 넣는지 알 수 있어요.

```preview
<div class="md-sheet" style="border-radius:24px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-subtle);padding-bottom:16px;gap:0">
  <span class="md-sheet__handle" aria-hidden="true" style="margin-bottom:8px"></span>
  <a class="md-item md-pressable" href="#" style="margin:0 -20px">{{icon:message}}<span class="md-item__body"><span class="md-list-title" style="font-weight:600">안심번호로 전화하기</span></span></a>
  <a class="md-item md-pressable" href="#" style="margin:0 -20px">{{icon:alert}}<span class="md-item__body"><span class="md-list-title" style="font-weight:600">고객센터에 묻기</span></span></a>
  <a class="md-item md-pressable" href="#" style="margin:0 -20px;color:var(--fg-critical)">{{icon:x}}<span class="md-item__body"><span class="md-list-title" style="font-weight:600;color:var(--fg-critical)">신고하기</span></span></a>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 자주 안 쓰는 행동 모음(전화, 신고, 차단, 공유) | 자주 쓰는 행동 → 화면에 [Button](button.html)으로 |
| | 하나 고르기 → [BottomSheet](bottom-sheet.html)의 고르기 시트 |

## 구조

1. [BottomSheet](bottom-sheet.html)
2. 행동 줄: 아이콘 + 이름([ListRow](list-row.html))
3. 위험한 행동: 맨 아래, `fg-critical`

## 속성

| 속성 | 값 |
|---|---|
| 순서 | 자주 쓰는 것 위, 위험한 것(신고, 차단, 나가기) 맨 아래 |
| 개수 | 6개까지 |

## 상태

줄마다 누름 `bg-transparent-pressed`. 누르면 시트가 닫히고 그 일을 해요. 위험한 것은 [Dialog](dialog.html)로 한 번 더 물어요.

## 치수

[BottomSheet](bottom-sheet.html)와 [ListRow](list-row.html)의 치수를 따라요. 아이콘 24px, 줄 최소 56px.

## 해요 / 하지 마요

```do 위험한 것은 맨 아래, 빨간 글자
<div style="display:grid"><div style="padding:16px 0;font-weight:600">공유하기</div><div style="padding:16px 0;font-weight:600;color:var(--fg-critical)">신고하기</div></div>
```

```dont 위험한 것을 맨 위에 두지 않아요
<div style="display:grid"><div style="padding:16px 0;font-weight:600;color:var(--fg-critical)">차단하기</div><div style="padding:16px 0;font-weight:600">공유하기</div></div>
```

## 가져다 쓰기

**캔버스(웹):** `md-overlay` + `md-sheet` 안에 `md-item` 줄들.

**앱(React Native):** 아직 없어요. iOS는 액션 시트, Android는 바텀시트를 따라요.

메뉴를 여는 버튼은 세로 점 셋 `ellipsis-vertical` 아이콘이에요(2027-01-02 아이콘 폴더에 더함). 세 줄 `menu`는 아래 탭의 더보기에만 써요. 캔버스는 같은 점 셋을 화면 안에 직접 그려 두었어요.

## 쓰인 화면

- 채팅 메뉴(`ChatMenu`), 시터 프로필 더보기(`SitterProfile`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
