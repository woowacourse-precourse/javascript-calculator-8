# javascript-calculator-precourse

## 기능 목록

### 1. 문자열 계산 요청

- [x] 사용자로부터 문자열을 입력받는다.

### 2. 구분자 식별

#### 2-1. 커스텀 구분자 식별

- [x] 입력 문자열 앞부분의 `//`와 `\n` 사이에 위치하는 문자를 구분자로 사용한다.

#### 2-2. 기본 구분자 식별

- [x] 커스텀 구분자가 식별되지 않았을 경우 `,(쉼표)`, `:(콜론)`을 구분자로 사용한다.

### 3. 문자열 분리

- [x] 식별된 구분자를 기준으로 문자열을 분리한다.

### 4. 숫자 추출

- [x] 분리된 문자열을 숫자형으로 변환한다.

### 5. 계산

- [x] 추출된 숫자들을 모두 더한 결과를 계산한다.

### 6. 결과 출력

- [x] 계산된 결과를 출력한다.

### 7. 예외 처리

- [x] 잘못된 값을 입력할 경우 "[ERROR]"로 시작하는 메시지와 함께 Error를 발생시킨 후 애플리케이션을 종료한다.

<br>

| 기능                            | 구현                      |
| ------------------------------- | ------------------------- |
| 문자열을 입력받는다.            | inputView (readUserInput) |
| 커스텀 구분자를 식별한다.       | customDelimiter           |
| 문자열을 분리한다.              | parseString               |
| 숫자를 추출한다.                | extractNumbers            |
| 합산을 요청한다.                | sum                       |
| 결과를 출력한다.                | outputView (printResult)  |
| 에러 메시지를 출력한다.         | outputView (printError)   |
| 문자열 덧셈 계산 전체 흐름 제어 | StringCalculator          |

<hr>

## 내부 흐름

|                                                                                                     |                                              |
| --------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 문자열 덧셈 계산을 요청한다.                                                                        | 사용자 -> StringCalculator                   |
| 문자열 입력을 요청한다.                                                                             | StringCalculator → inputView (readUserInput) |
| 입력된 문자열을 반환한다.                                                                           | inputView (readUserInput) → StringCalculator |
| 문자열에서 숫자 추출를 요청한다.                                                                    | StringCalculator → extractNumbers            |
| 문자열 분리를 요청한다.                                                                             | extractNumbers → parseString                 |
| 커스텀 구분자를 식별를 요청한다.                                                                    | parseString → customDelimiter                |
| 커스텀 구분자 정의 여부를 반환한다. (없을 경우 false, 있을 경우 { customDelimiter, contentString }) | customDelimite → parseString                 |
| 분리된 문자열 배열을 반환한다.                                                                      | parseString → extractNumber                  |
| 추출된 숫자를 배열로 반환한다.                                                                      | extractNumber → StringCalculator             |
| 숫자 배열의 합산을 요청한다.                                                                        | StringCalculator → sum                       |
| 합산된 결과를 반환한다.                                                                             | sum → StringCalculator                       |
| 계산 결과 출력을 요청한다.                                                                          | StringCalculator → outputView (printResult)  |
