import {
  isNotEmpty,
  isNumeric,
  isPositive,
} from '../utils/validator/predicates.js';

class CalculatorService {
  /**
   * 사용자 입력 문자열을 숫자 배열로 변환한다.
   *
   * 동작 과정:
   * 1. 커스텀 구분자 존재 여부에 따라 입력 문자열을 파싱한다.
   * 2. 파싱된 결과 배열의 유효성을 검증한다.
   * 3. 모든 원소를 숫자로 변환해 반환한다.
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {number[]} 숫자로 변환된 배열
   * @throws {Error} 입력값 검증에 실패한 경우
   */
  convertInputToNumbers(input) {
    const parsedInput = this.hasCustomDelimiter(input)
      ? this.parseCustom(input)
      : this.parseDefault(input);

    this.validateParsedInput(parsedInput);

    return parsedInput.map((item) => Number(item));
  }

  /**
   * 입력이 커스텀 구분자 형식인지 확인한다.
   * 예: '//;\n1;2;3' → true
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {boolean} 커스텀 구분자 형식이면 true, 아니면 false
   */
  hasCustomDelimiter(input) {
    const pattern = /^\/\/.*\\n/;
    return pattern.test(input);
  }

  /**
   * 커스텀 구분자 형식의 입력에서 숫자 부분을 추출하고 배열로 분할한다.
   *
   * 예: '//;\n1;2;3' → ['1', '2', '3']
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {string[]} 커스텀 구분자로 분할된 숫자 문자열 배열
   */
  parseCustom(input) {
    const result = this.extractDelimiterAndNumbers(input);

    if (!result) return [];

    const { delimiter, numbers } = result;
    return numbers.split(delimiter);
  }

  /**
   * 일반 구분자 형식의 입력에서 일반구분자로 입력값을 분할한다.
   *
   * 예: '1,2:3' → ['1', '2', '3']
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {string[]} 일반 구분자로 분할된 숫자 문자열 배열
   */
  parseDefault(input) {
    return input.split(/[,:]/);
  }

  /**
   * 커스텀 구분자 형식의 입력에서 구분자와 숫자 문자열을 추출한다.
   *
   * 예: '//;\n1;2;3' → { delimiter: ';', numbers: '1;2;3' }
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {{ delimiter: string, numbers: string }} 추출된 구분자와 숫자 문자열
   */
  extractDelimiterAndNumbers(input) {
    const pattern = /^\/\/(?<delimiter>[^\\n]*)\\n(?<numbers>[\s\S]*)$/;
    const match = input.match(pattern);

    if (!match || !match.groups) return null;

    return {
      delimiter: match.groups.delimiter,
      numbers: match.groups.numbers,
    };
  }

  /**
   * 파싱된 사용자 입력값(문자열 배열)이 유효한지 검증한다.
   *
   * 검증 규칙:
   * 1. 입력이 배열 형태인지 확인한다.
   * 2. 배열의 각 원소가 유효한 토큰(`isValidToken`)인지 검사한다.
   * 3. 하나라도 조건을 만족하지 않으면 예외를 발생시킨다.
   *
   * @param {string[]} tokens - 파싱된 문자열 배열
   * @throws {Error} 입력이 배열이 아니거나, 유효하지 않은 값이 포함된 경우
   */
  validateParsedInput(tokens) {
    if (!Array.isArray(tokens)) throw new Error('배열이 아닙니다.');
    const hasInvalid = tokens.some((token) => !this.isValidToken(token));
    if (hasInvalid) throw new Error('입력값이 유효하지 않습니다.');
  }

  /**
   * 개별 토큰이 유효한지 검사한다.
   *
   * 유효한 토큰의 조건:
   * - 비어 있지 않아야 함
   * - 숫자로 변환 가능해야 함
   * - 양수여야 함
   *
   * @param {string} token - 입력 문자열 토큰
   * @returns {boolean} 유효한 토큰이면 true, 그렇지 않으면 false
   */
  isValidToken(token) {
    return isNotEmpty(token) && isNumeric(token) && isPositive(token);
  }
}

export default CalculatorService;
