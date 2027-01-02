# 오류와 다시 하기

> **이 문서를 읽고 나면**
> - 안 됐을 때 무엇이 안 됐고 어떻게 하면 되는지 말할 수 있어요.
> - 오류를 어느 자리에 보여 줄지 고를 수 있어요.

## 푸는 문제

오류는 사용자의 잘못처럼 느껴지기 쉬워요. 모두돌봄은 **탓하지 않고, 할 일을 말하고, 다시 할 길을 둬요.**

## 흐름

| 무엇이 안 됐나 | 어디에 보여 주나 |
|---|---|
| 입력이 맞지 않음 | 그 입력창 아래 빨간 문장([TextField](../components/text-field.html)) |
| 목록, 화면을 불러오지 못함 | 그 칸에 [Result](../components/result.html) + "다시 시도" |
| 보내기, 저장 실패 | [Snackbar](../components/snackbar.html) + "다시 보내기" |
| 결제 실패 | 그 화면의 [Notice](../components/notice.html)(오류) + 결제 수단 바꾸기 |
| 인터넷 끊김 | 화면 위 한 줄 안내, 연결되면 저절로 사라짐 |

## 쓰는 부품

[TextField](../components/text-field.html)의 오류, [Result](../components/result.html), [Snackbar](../components/snackbar.html), [Notice](../components/notice.html).

## 문구

무엇이 + 어떻게:

| 이렇게 | 이렇게 하지 않아요 |
|---|---|
| 이메일 주소를 다시 확인해 주세요 | 잘못된 이메일입니다 |
| 시터 목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요 | 오류가 발생했습니다(500) |
| 결제가 되지 않았어요. 결제 수단을 확인해 주세요 | 결제 실패 |
| 로그인 링크가 만료됐어요. 다시 받아 주세요 | 토큰이 유효하지 않습니다 |

## 예외 상황

- **다시 해도 안 될 때:** 두 번째 실패부터 "고객센터에 묻기"를 함께 둬요.
- **입력 중 오류:** 쓰는 동안에는 오류를 띄우지 않고, 칸을 떠날 때나 보낼 때 보여 줘요.

## 해요 / 하지 마요

```do 탓하지 않고 할 일을
<div class="r-field"><span class="r-label">이메일</span><input class="r-input r-input--error" value="bori@"><span class="r-help r-help--error">{{icon:alert}}이메일 주소를 다시 확인해 주세요</span></div>
```

```dont 서버 문구와 코드를 그대로
<div class="r-field"><span class="r-label">이메일</span><input class="r-input r-input--error" value="bori@"><span class="r-help r-help--error">Error: invalid_email_format (400)</span></div>
```

## 쓰인 화면

- 로그인 이메일(`RLoginEmail`), 목록 상태 견본(`ListStates`)
