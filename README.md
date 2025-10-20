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

## 🧩 프로젝트 구조

```
📦 javascript-calculator
 ┣ 📂__tests__
 ┣ 📂src
 ┃ ┣ 📂controller
 ┃ ┃ ┗ CalculatorController.js
 ┃ ┣ 📂error
 ┃ ┣ 📂service
 ┃ ┃ ┗ CalculatorService.js
 ┃ ┣ 📂utils
 ┃ ┃ ┣ 📂validator
 ┃ ┃ ┃ ┗ predicates.js
 ┃ ┃ ┗ ArrayUtils.js
 ┃ ┣ 📂view
 ┃ ┃ ┣ InputView.js
 ┃ ┃ ┗ OutputView.js
 ┃ ┣ App.js
 ┃ ┗ index.js
 ┣ .gitignore
 ┣ package.json
 ┣ package-lock.json
 ┗ README.md
```

<br><br><br>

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

### ✅ ArrayUtils

- [x] 숫자 배열의 합계를 반환한다.
      → `sum(numbers: number[]): number`

- [x] 배열의 모든 원소가 특정조건을 만족하는지 테스트 한다.
      → `all(array: T[], callback): boolean`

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
const app = new App();

try {
  await app.run();
} catch (error) {
  // 아무 일도 안함
}
```

<br><br><br>

---

## 🧾 프로젝트 관련 학습 내용 정리 블로그 링크

- 커밋컨벤션 → [ESLint, 드디어 나도 써본다 (ESLint 9.x)](https://velog.io/@rednada1486/ESLint-%EB%93%9C%EB%94%94%EC%96%B4-%EB%82%98%EB%8F%84-%EC%8D%A8%EB%B3%B8%EB%8B%A4-ESLint-9.x)
- 테스트 코드 → [1주차 프로젝트 테스트 코드 분석](https://velog.io/@rednada1486/1%EC%A3%BC%EC%B0%A8-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%ED%85%8C%EC%8A%A4%ED%8A%B8-%EC%BD%94%EB%93%9C-%EB%B6%84%EC%84%9D)
- MVC 패턴 → [MVC 패턴 정리: App, Model, View, Controller, Service 역할 한눈에 보기](https://velog.io/@rednada1486/MVC-%ED%8C%A8%ED%84%B4-%EC%99%84%EB%B2%BD-%EC%A0%95%EB%A6%AC-App-Model-View-Controller-Service-%EC%97%AD%ED%95%A0-%ED%95%9C%EB%88%88%EC%97%90-%EB%B3%B4%EA%B8%B0)
- 정규표현식 → [JavaScript 정규표현식으로 커스텀 문자열 파싱하기](https://velog.io/@rednada1486/JavaScript-%EC%A0%95%EA%B7%9C%ED%91%9C%ED%98%84%EC%8B%9D%EC%9C%BC%EB%A1%9C-%EC%BB%A4%EC%8A%A4%ED%85%80-%EB%AC%B8%EC%9E%90%EC%97%B4-%EC%B6%94%EC%B6%9C%ED%95%98%EA%B8%B0)

<br><br><br>

---

## 🌱 학습 및 느낀 점

### 느낀 점 1

> `구현할 기능 목록`을 작성하고 프로젝트를 시작하니  
> 프로젝트를 진행하면서 방향을 잘 잡을 수 있었습니다.  
> 만약에 `구현할 기능 목록` 없이 프로젝트를 진행하였다면  
> 여긴 누구?! 나는 어디?! 하면서 방향을 잃을 수도 있었을 것 같습니다.

### 느낀 점 2

> 자바스크립트 기본 문법에 익숙해 졌습니다.  
> 처음에는 class 만들고 export 하는 것도 쉽지 않았었는데  
> 프로젝트를 진행하면서 어느샌가  
> 정규표현식을 사용해서 문자열을 파싱하는 단계에 이르렀습니다.  
> 다만, 아직 자바스크립트로 자유자재로 코딩을 할 수 있을 정도는 아니라서  
> `백준`이나 `프로그래머스` 문제를 좀 풀면서 조금 더 익숙해져야겠다고 느꼈습니다.

### 느낀 점 3

> 테스트 코드를 먼저 읽고 구현 방향을 예측하는 과정에서  
> **테스트 주도 개발(TDD)** 의 개념을 조금이나마 알게 되었습니다.  
> 테스트 코드를 직접 작성해보고 싶다는 생각이 들었기에  
> 다음 주에는 테스트 코드 공부를 진행해볼 예정입니다.
