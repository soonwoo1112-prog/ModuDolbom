# 상태

> **이 문서를 읽고 나면**
> - 부품이 가질 수 있는 상태 여섯 가지와 각각의 모습을 알 수 있어요.
> - 상태를 색만으로 나타내지 않는 법을 알 수 있어요.

## 원칙

- 모든 부품은 같은 이름의 상태를 써요: **기본, 누름, 고름, 비활성, 오류, 로딩.** 부품 장의 상태 표도 이 순서예요.
- **색만으로 구분하지 않아요.** 고름은 테두리와 체크로, 오류는 문장과 아이콘으로, 확정은 단어로도 보여요.
- 부품 장에 없는 상태 모습은 화면에서 새로 만들지 않아요.

## 여섯 가지

| 상태 | 뜻 | 모습 |
|---|---|---|
| 기본 | 아무것도 안 한 상태 | 부품 그대로 |
| 누름 | 손가락이 닿아 있는 동안 | 색 한 단계 + 0.97배([누름 피드백](feedback.html)) |
| 고름 | 사용자가 고른 것 | 2px `fg-neutral` 테두리 + 흰 체크가 든 검은 원. 칩과 날짜는 `bg-neutral-solid` 채움 |
| 비활성 | 지금 누를 수 없는 것 | `bg-disabled` 바탕, `fg-disabled` 글자 |
| 오류 | 입력이 맞지 않음 | 2px `stroke-critical-solid` 테두리 + 아래 빨간 문장과 아이콘 |
| 로딩 | 처리하는 중 | 버튼 안 도는 표시. 데이터 칸은 스켈레톤 |

```preview
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
  <div class="r-row" style="justify-content:space-between"><b style="font:600 16px/22px var(--font-sans)">기본</b><span class="r-tick"></span></div>
  <div class="r-row" aria-checked="true" style="justify-content:space-between"><b style="font:600 16px/22px var(--font-sans)">고름</b><span class="r-tick" style="background:var(--bg-neutral-solid);color:var(--fg-on-neutral-solid);box-shadow:none">{{icon:check}}</span></div>
  <div class="r-field"><span class="r-label">이메일</span><input class="r-input r-input--error" value="bori@" aria-invalid="true"><span class="r-help r-help--error">{{icon:alert}}이메일 주소를 다시 확인해 주세요</span></div>
  <div class="r-field"><span class="r-label">이름</span><input class="r-input r-input--off" value="보리" disabled></div>
</div>
```

## 비활성 대신

**아직 고를 것이 남은 화면에 회색 비활성 버튼을 놓지 않아요.** 무엇을 하면 되는지 말해 주지 않기 때문이에요. 대신 버튼 자리에서 할 일을 말하거나(`r-btn--guide`), 고를 때까지 버튼을 숨겨요. 비활성은 "지금은 정말 할 수 없는 것"(예: 지난 날짜)에만 써요.

## 데이터 칸의 네 모습

불러오는 데이터가 있는 칸은 네 가지를 모두 그려요.

| 모습 | 쓰는 부품 |
|---|---|
| 불러오는 중 | Skeleton |
| 비어 있음 | EmptyState |
| 안 됨 | Result(다시 하기 버튼) |
| 채워짐 | 원래 내용 |
