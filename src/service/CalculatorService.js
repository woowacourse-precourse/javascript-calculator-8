class CalculatorService {
  /**
   * 입력이 커스텀 구분자 형식인지 확인한다.
   * 예: "//;\n1;2;3" → true
   *
   * @param {string} input - 사용자 입력 문자열
   * @returns {boolean} 커스텀 구분자 형식이면 true, 아니면 false
   */
  hasCustomDelimiter(input) {
    const pattern = /^\/\/.*\\n/;
    return pattern.test(input);
  }
}

export default CalculatorService;
