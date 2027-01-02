# 불러오기

> **이 문서를 읽고 나면**
> - 기다리는 시간에 따라 어떤 표시를 쓸지 고를 수 있어요.

## 푸는 문제

기다림은 길이보다 "무엇을 기다리는지 모를 때" 더 길게 느껴져요. 불러오는 동안에도 화면이 어떤 모습이 될지 보여 주면 덜 기다리는 것처럼 느껴져요.

## 흐름

| 기다림 | 보여 줄 것 |
|---|---|
| 1초 안 | 아무것도 보여 주지 않아요(깜빡임이 더 거슬려요) |
| 처음 들어온 화면, 목록 | [Skeleton](../components/skeleton.html): 내용 모양 그대로의 뼈대 |
| 버튼을 누른 뒤(보내기, 결제) | [Loader](../components/loader.html): 버튼 안 도는 표시, 폭은 그대로 |
| 사진 올리기 | 사진 위 작은 도는 표시 |
| 더 불러오기(목록 끝) | 목록 끝에 뼈대 한두 줄 |
| 다시 불러오기(당겨서) | 플랫폼의 당겨서 새로 고침 표시 |

## 쓰는 부품

[Skeleton](../components/skeleton.html), [Loader](../components/loader.html), [Button](../components/button.html)의 로딩 상태.

## 문구

- 도는 표시에는 문구를 붙이지 않아요. 움직임 줄이기 설정에서만 버튼 글자가 "보내는 중"으로 바뀌어요.
- 오래 걸리면(10초 넘게) 한 줄 안내: "생각보다 오래 걸려요. 인터넷 연결을 확인해 주세요".

## 예외 상황

- **불러오기 실패:** [오류와 다시 하기](error.html).
- **움직임 줄이기:** 뼈대 반짝임과 도는 표시를 멈춰요.

## 해요 / 하지 마요

```do 버튼 안에서, 폭은 그대로
<button class="r-btn r-btn--brand" type="button" aria-busy="true"><span class="md-spinner" style="width:20px;height:20px"></span></button>
```

```dont 화면 전체를 막는 도는 표시
<div style="display:grid;place-items:center;height:120px;background:rgba(0,0,0,.4);border-radius:16px"><span class="md-spinner" style="width:32px;height:32px;color:#fff"></span></div>
```

## 쓰인 화면

- 로그인 이메일 보내기(`RLoginEmail`), 목록 상태 견본(디자인 시스템 `ListStates`)
