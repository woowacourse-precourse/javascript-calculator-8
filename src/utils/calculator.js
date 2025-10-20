export class Calculator {
  #defaultSeparator;
  #customSeparatorConfig;

  constructor(defaultSeparator, customSeparatorConfig) {
    this.#defaultSeparator = defaultSeparator;
    this.#customSeparatorConfig = customSeparatorConfig;
  }

  /**
   * 커스텀 구분자로부터 숫자 문자열 부분만 추출합니다.
   * @param {string} input
   * @returns {string}
   */
  #extractNumberInput(input) {
    return input.substring(
      input.indexOf(this.#customSeparatorConfig.END) +
        this.#customSeparatorConfig.END.length
    );
  }

  /**
   * 커스텀 구분자가 존재하는지 검사합니다.
   * @param {string} input 입력 문자열
   * @returns {boolean}
   */
  #hasCustomSeparator(input) {
    return (
      input.startsWith(this.#customSeparatorConfig.START) &&
      input.includes(this.#customSeparatorConfig.END)
    );
  }

  /**
   * 커스텀 구분자를 추출합니다.
   * @param {string} input 입력 문자열
   * @returns {string}
   */
  #extractCustomSeparator(input) {
    return input.substring(
      this.#customSeparatorConfig.START.length,
      input.indexOf(this.#customSeparatorConfig.END)
    );
  }

  /**
   * 숫자 문자열을 구분자로 분리합니다.
   * @param {string} numberInput 숫자 문자열
   * @param {string[] | string} separator 구분자 배열
   * @returns {string[]}
   */
  static #splitBySeparator(numberInput, separator) {
    const escapedSeparators = Array.isArray(separator)
      ? separator
          .map((sep) => sep.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
          .join("|")
      : separator.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(escapedSeparators);
    return numberInput.split(regex);
  }

  /**
   * 입력값을 양수로 변환합니다.
   * @param {string} number
   * @returns {number}
   */
  static #toPositiveNumber(number) {
    const num = Number(number);
    if (isNaN(num)) {
      throw new Error(`숫자가 아닌 값이 있어요: ${number}`);
    }
    if (num < 0) {
      throw new Error(`양수가 아닌 값이 있어요: ${number}`);
    }

    return num;
  }

  /**
   * 숫자 배열의 합을 계산합니다.
   * @param {number[]} numbers 숫자 배열
   */
  static #calculateSum(numbers) {
    if (numbers.length === 0) {
      return 0;
    }

    return numbers.reduce((acc, num) => acc + num, 0);
  }

  /**
   * 입력값을 검증합니다.
   * @param {string} input 입력 문자열
   * @throws {Error} 유효하지 않은 입력값인 경우
   */
  static #validateInput(input) {
    if (typeof input !== "string") {
      throw new Error("입력값은 문자열이어야 합니다.");
    }

    if (input.trim().length === 0) {
      throw new Error("입력값이 비어있습니다.");
    }
  }

  /**
   * 문자열을 파싱하고 합계를 계산합니다
   * @param {string} input 입력 문자열
   * @returns {number} 계산 결과
   */
  calculate(input) {
    Calculator.#validateInput(input);

    let separator;
    let numberInput;

    if (this.#hasCustomSeparator(input)) {
      separator = this.#extractCustomSeparator(input);
      numberInput = this.#extractNumberInput(input);
    } else {
      separator = this.#defaultSeparator;
      numberInput = input;
    }

    if (numberInput.trim().length === 0) {
      return 0;
    }

    const numbers = Calculator.#splitBySeparator(numberInput, separator).map(
      (num) => Calculator.#toPositiveNumber(num)
    );

    return Calculator.#calculateSum(numbers);
  }
}
