export class Validator {
  // 유효한 구분자인지 검사 (문자인지 확인)
  static validateSeparators(separator) {
    if (!Array.isArray(separator) || separator.length === 0) {
      throw new Error("[ERROR] 구분자는 하나 이상이여야 합니다.");
    }

    separator.forEach((sep) => {
      if (typeof sep !== "string" || sep.length !== 1) {
        throw new Error("[ERROR] 각 구분자는 하나의 문자여야 합니다.");
      }
    });
  }

  // 유효한 숫자인지 검사 (숫자 형식 검증)
  static validateNumbers(numStrs) {
    numStrs.forEach((numStr) => {
      const trimmed = numStr.trim();
      if (trimmed === "" || isNaN(Number(trimmed))) {
        throw new Error("[ERROR] 올바른 숫자 형식이 아닙니다.");
      }
    });
  }

  // 양수인지 검사
  static validatePositiveNumbers(numStrs) {
    numStrs.forEach((numStr) => {
      const num = Number(numStr.trim());
      if (num < 0) {
        throw new Error("[ERROR] 음수는 허용되지 않습니다.");
      }
    });
  }
}
