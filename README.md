# javascript-calculator-precourse

## 🧮 문자열 덧셈 계산기 프로젝트 개요

문자열 형태로 입력된 숫자를 더하는  
**문자열 덧셈 계산기** 프로젝트입니다.

```bash
# 입출력 예시1
덧셈할 문자열을 입력해 주세요.
1,2:3
결과 : 6
```

```bash
# 입출력 예시2
덧셈할 문자열을 입력해 주세요.
//;\n1;2;3
결과 : 6
```

입력값을 파싱하고, 검증한 뒤 결과를 출력하는 전 과정을  
**MVC 패턴** 기반으로 구현했습니다.  
테스트 코드를 먼저 분석하고,  
요구사항을 만족하는 코드를 단계적으로 작성하며 진행했습니다.

<br><br><br>

---

## 🧠 프로그램 실행 흐름도

![diagram](./img/diagram.png)

---

<br><br><br>

---

## ⚙️ MVC 구조 설명

| 역할           | 파일                            | 설명                                   |
| -------------- | ------------------------------- | -------------------------------------- |
| **Model**      | `CalculatorService.js`          | 입력값 파싱, 검증, 합계 계산 로직 담당 |
| **View**       | `InputView.js`, `OutputView.js` | 사용자 입력과 결과 출력 담당           |
| **Controller** | `CalculatorController.js`       | 전체 흐름 제어, Model-View 연결        |
| **App**        | `App.js`                        | 프로그램 실행 진입점                   |

<br><br><br>

---

## 📋 구현할 기능 목록

### ✅ InputView

- [x] 사용자에게 질의를 하고 사용자가 입력한 값을 반환한다.
      → `readInput(): string`

---

### ✅ OutputView

- [x] 계산 결과를 형식에 맞게 출력한다.
      → `printResult(result: number): void`
- [x] 에러 메시지를 형식에 맞게 출력한다. (예: `[ERROR] 입력값이 잘못되었습니다.`)
      → `printError(message: string): void`

---

### ✅ CalculatorController

- [x] 사용자 입력을 처리하고 계산결과 또는 에러 메시지를 출력한다.
      → `start(): Promise<void>`

---

### ✅ CalculatorService

- [x] 입력 전체를 처리하고 최종 합계를 반환한다.
      → `calculate(input: string): number`
- [x] 사용자 입력값을 파싱한다.
      → `parse(input: string): string[]`
- [x] 사용자 입력이 커스텀 구분자 형식인지 확인한다.
      → `hasCustomDelimiter(input: string): boolean`
- [x] 커스텀 구분자로 숫자부분을 분할하여 배열행태로 반환한다.
      → `parseCustom(input: string): string[]`
- [x] 사용자 입력값을 일반 구분자로 분할한다.
      → `parseDefault(input: string): string[]`
- [x] 커스텀 구분자 형식의 입력에서 구분자와 숫자부분을 추출한다.
      → `extractDelimiterAndNumbers(input: string): {delimiter: string, numbers: string}`
- [x] 파싱된 사용자 입력값(문자열 배열)을 검증한다.
      → `validateParsedInput(tokens: string[]): Error`

---

### ✅ Validator

- [x] (검증규칙) 인자가 ''(빈 문자열)인지 확인한다.
      → `isNotEmpty(item: unknown): boolean`
- [x] (검증규칙) 인자가 숫자인지 확인한다.
      → `isNumeric(item: unknown): boolean`
- [x] (검증규칙) 인자가 양수인지 확인한다.
      → `isPositive(item: unknown): boolean`

---

### ✅ ArrayUtils

- [x] 숫자 배열의 합계를 반환한다.
      → `sum(numbers: number[]): number`

<br><br><br>

---

## 🔍 트러블슈팅

### 🧩 문제 1: 문자열 입력에서 `\n` 인식 문제

**현상**  
콘솔에 `//;\n1;2;3` 입력 시  
정규표현식 `/^\/\/.*\n/` 이 매칭되지 않음

**원인**  
사용자가 입력한 `\n` 은 문자열 리터럴 안의 개행이 아니라,  
단순히 문자 두 개 `\`와 `n`으로 전달된다.

**해결**

`\\n` 형태로 escape 처리

```js
// 잘못된 패턴
/^\/\/.*\n/  // false

// 올바른 패턴
/^\/\/.*\\n/ // true
```

---

### 🧩 문제 2: 예외 발생 시 콘솔 에러로그(스택트레이스) 출력됨

**현상**  
에러 발생 시 `[ERROR] 입력값이 잘못되었습니다.` 외에도  
Node.js의 **스택트레이스(에러 로그)** 가 함께 출력되거나,  
동일 메시지가 **두 번** 출력됨.

예시)

```
[ERROR] 입력값이 잘못되었습니다.
Error: Invalid input
    at CalculatorService...
    at ...
```

**원인**  
`App.run()`의 `async` 에러가 상위로 전파

**해결**  
index.js에서 try/catch로 감싸기

```js
// index.js
const app = new App();

try {
  await app.run();
} catch (error) {
  // 아무 일도 안함
}
```

<br><br><br>

---

## 🧾 학습 기록 (개인블로그)

- [ESLint, 드디어 나도 써본다 (ESLint 9.x)](https://velog.io/@rednada1486/ESLint-%EB%93%9C%EB%94%94%EC%96%B4-%EB%82%98%EB%8F%84-%EC%8D%A8%EB%B3%B8%EB%8B%A4-ESLint-9.x)
- [1주차 프로젝트 테스트 코드 분석](https://velog.io/@rednada1486/1%EC%A3%BC%EC%B0%A8-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%ED%85%8C%EC%8A%A4%ED%8A%B8-%EC%BD%94%EB%93%9C-%EB%B6%84%EC%84%9D)
- [MVC 패턴 정리: App, Model, View, Controller, Service 역할 한눈에 보기](https://velog.io/@rednada1486/MVC-%ED%8C%A8%ED%84%B4-%EC%99%84%EB%B2%BD-%EC%A0%95%EB%A6%AC-App-Model-View-Controller-Service-%EC%97%AD%ED%95%A0-%ED%95%9C%EB%88%88%EC%97%90-%EB%B3%B4%EA%B8%B0)
- [JavaScript 정규표현식으로 커스텀 문자열 파싱하기](https://velog.io/@rednada1486/JavaScript-%EC%A0%95%EA%B7%9C%ED%91%9C%ED%98%84%EC%8B%9D%EC%9C%BC%EB%A1%9C-%EC%BB%A4%EC%8A%A4%ED%85%80-%EB%AC%B8%EC%9E%90%EC%97%B4-%EC%B6%94%EC%B6%9C%ED%95%98%EA%B8%B0)

<br><br><br>

---

## 🌱 느낀 점

### 💡 느낀 점 1 — “구현할 기능 목록의 힘”

구현할 기능 목록을 작성하고 프로젝트를 시작하니  
진행하면서 **방향을 명확히 잡을 수 있었습니다.**  
만약 기능 목록 없이 시작했다면  
_"여긴 누구?! 나는 어디?!"_ 하며 헤맸을지도 모르겠습니다. 😅  
앞으로도 프로젝트를 시작하기 전에 **구현할 기능 목록을 정리하는 것**을 잊지 않으려 합니다.

---

### 🧩 느낀 점 2 — “자바스크립트 문법에 익숙해지다”

처음에는 `class`를 만들고 `export` 하는 것조차 쉽지 않았지만,  
프로젝트를 진행하며 어느새 **정규표현식으로 문자열을 파싱**하는 단계까지 오게 되었습니다. ✨  
아직은 자유자재로 다루기엔 부족하지만,  
앞으로 **백준 / 프로그래머스 문제풀이**를 통해 꾸준히 연습하며  
자바스크립트 문법을 손에 익히고자 합니다. 💪

---

### 🧠 느낀 점 3 — “MVC 패턴, 시행착오 속 깨달음”

이번 과제에서 가장 많은 시간을 투자한 부분은  
**MVC 패턴을 학습하고 프로젝트에 적용하는 과정**이었습니다.  
처음에는 “Model, View, Controller가 뭐지…?” 하며 많이 헤맸지만,  
시행착오 끝에 다음과 같은 흐름을 이해하게 되었습니다.

> Controller는 흐름을 제어하고,  
> Service는 비즈니스 로직을 담당하며,  
> View는 화면 입출력을 처리한다.

아직 확신이 생길 정도는 아니지만 😅  
다음 주에는 **코드리뷰 품앗이**를 통해 다른 사람의 코드를 보고  
피드백을 주고받으며 1주차 프로젝트를 **리팩토링**해볼 계획입니다. 🔄

---

### 🧪 느낀 점 4 — “테스트 코드로 배우는 TDD”

테스트 코드를 먼저 분석하고 구현 방향을 유추하는 과정에서  
**테스트 주도 개발(TDD)** 을 자연스럽게 체험할 수 있었습니다.  
테스트 코드가 있으면 프로젝트를 진행하거나 유지보수할 때  
정말 든든하다는 걸 느꼈습니다. 🧱

다만 모든 메서드에 대한 테스트가 있었으면 좋았겠다는 **아쉬움**도 있었습니다.  
아직은 테스트 코드가 조금 “외계어👽” 같지만,  
다음 주에는 📘 **「단위 테스트의 기술」** 교재로  
테스트 코드 작성에 대해 더 깊이 공부해보고자 합니다. 🚀

---
