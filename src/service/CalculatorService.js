class CalculatorService {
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
}

export default CalculatorService;
