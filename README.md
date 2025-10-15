# 🧮 문자열 덧셈 계산기 기능 명세

## 1. Domain

### 1) `Numbers`

- 숫자 목록을 보유합니다.
- 주어진 숫자들의 합계를 계산합니다.

### 2) `Delimiters`

- 기본 구분자(`,`, `:`)를 관리합니다.
- 커스텀 구분자를 저장합니다.
- 모든 구분자 목록을 반환합니다.

## 2. Model

### 1) `DelimitersParser`

- 입력 문자열에서 커스텀 구분자 패턴(`//`, `\n`)을 찾습니다.
- 커스텀 구분자가 있으면, 커스텀 구분자를 포함한 `Delimiters` 인스턴스를 반환합니다.
- 커스텀 구분자가 없으면, 기본 구분자만 포함한 `Delimiters` 인스턴스를 반환합니다.

### 2) `DelimiterPrefixRemover`

- 커스텀 구분자 선언부를 제거하고, 실제 계산식만 추출합니다.

### 3) `NumbersParser`

- 전달 받은 구분자 목록을 기준으로 문자열을 분리합니다.
- 분리된 문자열 토큰을 숫자로 변환하여 `Numbers` 인스턴스를 반환합니다.

### 4) `Calculator`

- 빈 문자열은 `0`으로 처리합니다.
- `DelimitersParser`로 `Delimiters` 인스턴스를 생성합니다.
- `DelimiterPrefixRemover`로 실제 계산식을 얻습니다.
- `NumbersParser`로 `Numbers` 인스턴스를 생성합니다.
- `Numbers` 인스턴스의 합계 계산하여 반환합니다.

## 3. View

### 1) `InputView`

- 사용자에게 입력 안내 메시지를 표시합니다.
- 계산할 문자열을 입력받습니다.

### 2) `OutputView`

- 계산 결과를 출력합니다.
- 예외 발생 시 에러 메시지를 출력합니다.

## 4. Controller

### 1) `CalculatorController`

- `InputView`를 통해 입력을 받습니다.
- `Calculator`를 통해 계산을 수행합니다.
- `OutputView`를 통해 결과를 출력합니다.
- 예외 발생 시 `OutputView`로 에러 메시지를 전달하고 프로그램을 종료합니다.

## 5. 유틸 함수

### 1) `validators`

- 입력값이 유효하지 않은 경우 예외를 발생시킵니다.
- 잘못된 형식 또는 음수 입력에 대해 `[ERROR]`로 시작하는 메시지를 제공합니다.
