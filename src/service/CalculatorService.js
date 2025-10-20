import ArrayUtils from '../utils/ArrayUtils.js';
import {
  isNotEmpty,
  isNumeric,
  isPositive,
} from '../utils/validator/predicates.js';

class CalculatorService {
  /**
   * 사용자 입력 문자열을 계산하여 최종 합계를 반환한다.
   *
   * 동작 과정:
   * 1. 입력 문자열을 파싱하여 숫자 토큰 배열을 얻는다. (parse)
   * 2. 파싱된 토큰 배열의 유효성을 검증한다. (validateParsedInput)
   * 3. 유효한 토큰들을 숫자로 변환한다.
   * 4. 숫자 배열의 모든 원소를 합산하여 반환한다.
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {number} 입력값을 계산한 최종 합계
   * @throws {Error} 입력값 검증에 실패하거나 파싱 중 오류가 발생한 경우
   */
  calculate(input) {
    if (input.trim() === '') return 0;

    // 1) 파싱
    const parsedInput = this.parse(input);

    // 2) 검증
    this.validateParsedInput(parsedInput);

    // 3) 변환
    const numbers = parsedInput.map((token) => Number(token));

    // 4) 합계
    return ArrayUtils.sum(numbers);
  }

  /**
   * 사용자 입력 문자열을 파싱한다.
   *
   * 입력이 커스텀 구분자 형식인지 판별하여,
   * 해당 형식에 맞는 파서(parseCustom 또는 parseDefault)로 위임한다.
   *
   * 예:
   * - "//;\n1;2;3" → ["1", "2", "3"]
   * - "1,2:3" → ["1", "2", "3"]
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {string[]} 구분자 기준으로 분리된 문자열 배열
   */
  parse(input) {
    return this.hasCustomDelimiter(input)
      ? this.parseCustom(input)
      : this.parseDefault(input);
  }

  /**
   * 입력이 커스텀 구분자 형식인지 확인한다.
   * 예: '//;\n1;2;3' → true
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {boolean} 커스텀 구분자 형식이면 true, 아니면 false
   */
  hasCustomDelimiter(input) {
    const pattern = /^\/\/[\D]*\\n/;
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
    if (!Array.isArray(tokens)) throw new Error('[ERROR] 배열이 아닙니다.');
    const hasInvalid = tokens.some((token) => !this.isValidToken(token));
    if (hasInvalid) throw new Error('[ERROR] 입력값이 유효하지 않습니다.');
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
