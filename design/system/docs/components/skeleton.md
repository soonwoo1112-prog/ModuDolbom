# Skeleton

불러오는 동안 내용 자리를 회색 뼈대로 보여 주는 부품이에요.

> **이 문서를 읽고 나면**
> - 불러오는 화면을 내용 모양 그대로 그릴 수 있어요.

```preview
<div style="display:grid;gap:16px">
  <div style="display:flex;gap:12px;align-items:center"><span class="md-skel md-skel--circle" style="width:48px;height:48px"></span><span style="flex:1;display:grid;gap:8px"><span class="md-skel md-skel--line" style="width:40%"></span><span class="md-skel md-skel--line" style="width:70%"></span></span></div>
  <div style="display:flex;gap:12px;align-items:center"><span class="md-skel md-skel--circle" style="width:48px;height:48px"></span><span style="flex:1;display:grid;gap:8px"><span class="md-skel md-skel--line" style="width:30%"></span><span class="md-skel md-skel--line" style="width:60%"></span></span></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 목록, 카드, 프로필을 처음 불러올 때 | 버튼을 누른 뒤 처리 중 → [Loader](loader.html)(버튼 안) |
| | 1초 안에 끝나는 것 → 아무것도 보이지 않아도 돼요 |

## 구조

내용과 같은 크기, 같은 모서리의 `bg-neutral-weak` 면들.

## 속성

| 모양 | 쓰는 곳 |
|---|---|
| 줄(`--line`) | 글 한 줄, 높이 14px, 알약 |
| 원(`--circle`) | 사람 자리, 둥근 사진 |
| 네모 | 강아지 사진, 카드(그 부품의 모서리 그대로) |

## 상태

천천히 밝기가 흐르듯 바뀌어요(1.4초 주기). 움직임 줄이기에서는 멈춰요.

## 치수

내용의 치수를 그대로 따라요. 줄 길이는 실제 글 길이처럼 조금씩 다르게(40%, 70%).

## 해요 / 하지 마요

```do 내용 모양 그대로
<div style="display:flex;gap:12px;align-items:center"><span class="md-skel md-skel--circle" style="width:48px;height:48px"></span><span style="flex:1;display:grid;gap:8px"><span class="md-skel md-skel--line" style="width:40%"></span><span class="md-skel md-skel--line" style="width:70%"></span></span></div>
```

```dont 가운데 도는 원만 두면 무엇이 오는지 몰라요
<div style="display:grid;place-items:center;height:80px"><span class="md-spinner" style="width:24px;height:24px;color:var(--fg-neutral-subtle)"></span></div>
```

## 가져다 쓰기

**캔버스(웹):** `md-skel` + `--line`, `--circle`.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 상태 견본(`ListStates` 미리보기), 동네 이야기 불러오기

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
