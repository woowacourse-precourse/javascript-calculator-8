class Validation {
  static validateInput(input) {
    // 커스텀 구분자 형식이 아닌 경우
    if (input.startsWith('//')) {
      // '\n'이 없는 경우
      if (!input.includes('\\n')) {
        throw new Error('[ERROR]');
      }

      const delimiterEndIndex = input.indexOf('\\n');
      const customDelimiter = input.slice(2, delimiterEndIndex);
      const numbers = input.slice(delimiterEndIndex + 2);

      // 빈 구분자인 경우
      if (customDelimiter === '') {
        throw new Error('[ERROR]');
      }

      // 숫자 부분이 없는 경우
      if (numbers === '') {
        throw new Error('[ERROR]');
      }
    }
  }

  static validateAndParse(numArray) {
    return numArray.map((str) => {
      const trimmed = str.trim();
      
      // 빈 문자열 체크 (구분자가 연속으로 있는 경우)
      if (trimmed === '') {
        throw new Error('[ERROR]');
      }

      // 숫자로 변환
      const num = Number(trimmed);

      // 숫자가 아닌 경우
      if (isNaN(num)) {
        throw new Error('[ERROR]');
      }

      // 음수 체크
      if (num < 0) {
        throw new Error('[ERROR]');
      }

      return num;
    });
  }
}

export default Validation;
