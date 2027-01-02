# Switch

설정을 바로 켜고 끄는 부품이에요. 누르는 순간 적용돼요.

> **이 문서를 읽고 나면**
> - Switch를 설정 줄에 놓을 수 있어요.
> - Switch와 Checkbox를 구분할 수 있어요.

```preview
<div style="margin:-24px -20px">
  <label class="md-item" style="cursor:pointer;grid-template-columns:minmax(0,1fr) auto"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">보호자 검색에 보이기</span><span class="md-item__muted">끄면 지금 손님만 받고 새 검색에서 빠져요</span></span><input class="md-switch" type="checkbox" role="switch" checked></label>
  <label class="md-item" style="cursor:pointer;grid-template-columns:minmax(0,1fr) auto"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">반복 예약 받기</span></span><input class="md-switch" type="checkbox" role="switch"></label>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 누르면 바로 적용되는 설정(알림, 검색에 보이기) | 저장 버튼을 눌러야 적용되는 것, 동의 → [Checkbox](checkbox.html) |
| | 조건 걸러 보기 → [Chip](chip.html) |

## 구조

1. 설정 줄: [ListRow](list-row.html) 안, 오른쪽에 Switch
2. 트랙: 알약
3. 손잡이: 흰 원, 켜지면 오른쪽으로

## 속성

| 속성 | 값 |
|---|---|
| 설명 | 끄면 무엇이 달라지는지 줄 보조에 한 줄 |

## 상태

| 상태 | 트랙 | 손잡이 |
|---|---|---|
| 꺼짐 | `stroke-neutral-weak` 계열 회색 | 왼쪽 흰 원 |
| 켜짐 | `bg-neutral-solid` | 오른쪽 흰 원 |
| 비활성 | `bg-disabled` | 흐린 흰 원 |

켜짐은 검정이에요. 초록으로 채우는 고르기 부품은 체크박스 하나예요.

## 치수

| 자리 | 값 |
|---|---|
| 트랙 | 44×26px, 알약 |
| 손잡이 | 18px 원 |
| 누르는 영역 | 줄 전체 |

## 해요 / 하지 마요

```do 줄 전체를 누르면 켜지고 꺼져요
<label class="md-item" style="margin:-24px -20px;cursor:pointer;grid-template-columns:minmax(0,1fr) auto"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">새 요청 알림</span></span><input class="md-switch" type="checkbox" role="switch" checked></label>
```

```dont 저장해야 적용되는 칸에 Switch를 두지 않아요
<div style="display:grid;gap:12px"><label class="md-item" style="margin:0 -20px;cursor:pointer;grid-template-columns:minmax(0,1fr) auto"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">이용약관 동의</span></span><input class="md-switch" type="checkbox" role="switch"></label><button class="r-btn r-btn--brand" type="button">저장하기</button></div>
```

## 가져다 쓰기

**캔버스(웹)**

```html
<label class="md-item" style="grid-template-columns:minmax(0,1fr) auto"><span class="md-item__body"><span class="md-list-title">새 요청 알림</span></span><input class="md-switch" type="checkbox" role="switch"></label>
```

**앱(React Native):** 아직 없어요. 플랫폼 Switch에 이 장의 색을 입혀요.

캔버스 `md-switch`의 켜짐은 2027-01-02에 초록에서 검정으로 바꿨어요.

## 쓰인 화면

- 시터 서비스 설정(`SitterService`), 알림 설정(`SettingsNotify`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀. 켜짐을 검정으로 정하고 캔버스도 맞춤
