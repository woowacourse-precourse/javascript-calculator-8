# javascript-calculator-precourse

## ✨ 구현할 기능 목록

### ✅ InputView

- [ ] `readInput(): string`  
      → 사용자로부터 입력 문자열을 한 줄 읽어 반환한다.

---

### ✅ OutputView

- [ ] `printResult(result: number): void`  
      → 정상 결과를 `"결과 : {number}"` 형식으로 출력한다.
- [ ] `printError(message: string): void`  
      → 에러 메시지를 그대로 출력한다.  
       (예: `[ERROR] 입력값이 잘못되었습니다.`)

---

### ✅ CalculatorController

- [ ] `start(): Promise<void>`  
      → 입력을 받는다 → `CalculatorService`에 전달한다 → 결과를 받아 출력한다.  
      → 예외 발생 시 `OutputView.printError()`로 에러 메시지를 출력한다.

---

### ✅ CalculatorService

- [ ] `calculate(input: string): number`  
      → 입력 전체를 처리해 최종 합계를 반환한다.  
      → 내부적으로 `convertInputToNumbers()`와 `calculateSum()`을 순차 실행한다.

- [ ] `convertInputToNumbers(input: string): number[]`  
      → 빈 문자열이면 `[]` 반환(합계는 0 처리).  
      → `isCustomDelimiterMode()`로 모드 판별 후 `parseCustom()` 또는 `parseDefault()` 수행.  
      → 토큰을 `Number`로 변환한다.  
      → **Validator**를 이용해 숫자 배열 및 양수 여부를 검사한다.  
      → 유효하지 않으면 예외 throw(`[ERROR] 입력값이 잘못되었습니다.`).

- [ ] `calculateSum(numbers: number[]): number`  
      → 숫자 배열 합계를 반환한다.

- [ ] `isCustomDelimiterMode(input: string): boolean`  
      → `"//"`로 시작하고 이후에 줄바꿈(`\n`)이 존재하면 `true`.

- [ ] `parseCustom(input: string): string[]`  
      → `"//<delim>\n"`에서 `<delim>` 추출.  
      → (정규식 메타문자 이스케이프 포함) 구분자 준비 후  
       `Parser.splitByDelimiter(<본문>, <delim or RegExp>)` 호출로 토큰 배열 반환.

- [ ] `parseDefault(input: string): string[]`  
      → 기본 구분자 `,` 또는 `:` 기준으로  
       `Parser.splitByDelimiter(<전체 입력>, /,|:/)` 호출로 토큰 배열 반환.

---

### ✅ Parser

- [ ] `splitByDelimiter(text: string, delimiter: RegExp | string): string[]`  
      → 전달받은 `text`를 **주어진 `delimiter`로만** `split`하여 토큰 배열을 반환한다.  
      → **비즈니스 로직(모드 판별, 커스텀 헤더 파싱 등)은 포함하지 않는다.**

---

### ✅ Validator

- [ ] `isNumericArray(values: unknown[]): boolean`  
      → 배열의 **모든 원소가 숫자 타입이며 NaN이 아닌지**를 확인한다.  
      → 모두 숫자면 `true`, 아니면 `false` 반환.

- [ ] `isPositiveNumericArray(values: unknown[]): boolean`  
      → 배열의 **모든 원소가 0 이상의 숫자(양의 정수)**인지 확인한다.  
      → 모든 값이 양수면 `true`, 아니면 `false` 반환.
