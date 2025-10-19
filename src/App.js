import { MissionUtils } from "@woowacourse/mission-utils";

// 상수 정의
const DELIMITER_PATTERN = /[,:]/;
const CUSTOM_DELIMITER_PREFIX = "//";
const ERROR_MESSAGES = {
  INVALID_CUSTOM_DELIMITER: "[ERROR] 잘못된 커스텀 구분자 형식입니다.",
  INVALID_NUMBER: "[ERROR] 숫자가 아닌 값이 입력되었습니다.",
  NEGATIVE_NUMBER: "[ERROR] 음수는 입력할 수 없습니다.",
};

/**
 * 문자열 덧셈 계산기 애플리케이션
 */
class App {
  /**
   * 애플리케이션 실행
   */
  async run() {
    const input = await this.getUserInput();
    const result = this.calculate(input);
    this.printResult(result);
  }

  /**
   * 사용자로부터 입력을 받습니다
   * @returns {Promise<string>} 사용자가 입력한 문자열
   */
  async getUserInput() {
    return await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요."
    );
  }

  /**
   * 입력된 문자열을 계산합니다
   * @param {string} input - 계산할 문자열
   * @returns {number} 계산 결과
   */
  calculate(input) {
    const numbers = this.parseNumbers(input);
    return this.sumNumbers(numbers);
  }

  /**
   * 입력 문자열에서 숫자를 추출합니다
   * @param {string} input - 입력 문자열
   * @returns {number[]} 추출된 숫자 배열
   */
  parseNumbers(input) {
    const { delimiter, numbersString } = this.parseDelimiter(input);
    const numberStrings = this.splitByDelimiter(numbersString, delimiter);
    return this.convertToNumbers(numberStrings);
  }

  /**
   * 구분자를 파싱합니다
   * @param {string} input - 입력 문자열
   * @returns {Object} 구분자와 숫자 문자열
   */
  parseDelimiter(input) {
    if (input.startsWith(CUSTOM_DELIMITER_PREFIX)) {
      return this.parseCustomDelimiter(input);
    }
    return { delimiter: DELIMITER_PATTERN, numbersString: input };
  }

  /**
   * 커스텀 구분자를 파싱합니다
   * @param {string} input - 입력 문자열
   * @returns {Object} 구분자와 숫자 문자열
   */
  parseCustomDelimiter(input) {
    const newlineIndex = input.indexOf("\n");
    const escapedNewlineIndex = input.indexOf("\\n");

    const delimiterEndIndex =
      newlineIndex !== -1 ? newlineIndex : escapedNewlineIndex;
    const numbersStartIndex =
      newlineIndex !== -1 ? newlineIndex + 1 : escapedNewlineIndex + 2;

    if (delimiterEndIndex === -1) {
      throw new Error(ERROR_MESSAGES.INVALID_CUSTOM_DELIMITER);
    }

    const delimiter = input.substring(
      CUSTOM_DELIMITER_PREFIX.length,
      delimiterEndIndex
    );
    const numbersString = input.substring(numbersStartIndex);

    return { delimiter, numbersString };
  }

  /**
   * 구분자를 기준으로 문자열을 분리합니다
   * @param {string} numbersString - 숫자 문자열
   * @param {string|RegExp} delimiter - 구분자
   * @returns {string[]} 분리된 문자열 배열
   */
  splitByDelimiter(numbersString, delimiter) {
    return numbersString.split(delimiter);
  }

  /**
   * 문자열 배열을 숫자 배열로 변환합니다
   * @param {string[]} numberStrings - 숫자 문자열 배열
   * @returns {number[]} 숫자 배열
   */
  convertToNumbers(numberStrings) {
    return numberStrings.map((str) => this.parseNumber(str.trim()));
  }

  /**
   * 단일 문자열을 숫자로 변환합니다
   * @param {string} str - 변환할 문자열
   * @returns {number} 변환된 숫자
   */
  parseNumber(str) {
    if (str === "") {
      return 0;
    }

    const number = parseInt(str, 10);
    if (Number.isNaN(number)) {
      throw new Error(ERROR_MESSAGES.INVALID_NUMBER);
    }

    if (number < 0) {
      throw new Error(ERROR_MESSAGES.NEGATIVE_NUMBER);
    }

    return number;
  }

  /**
   * 숫자 배열의 합을 계산합니다
   * @param {number[]} numbers - 숫자 배열
   * @returns {number} 합계
   */
  sumNumbers(numbers) {
    return numbers.reduce((sum, number) => sum + number, 0);
  }

  /**
   * 계산 결과를 출력합니다
   * @param {number} result - 계산 결과
   */
  printResult(result) {
    MissionUtils.Console.print(`결과 : ${result}`);
  }
}

export default App;
