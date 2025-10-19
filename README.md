# javascript-calculator-precourse

## ✨ 구현할 기능 목록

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
