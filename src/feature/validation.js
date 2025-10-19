import Parser from "./parser.js";

let validationInstance;

export default class Validation {
  constructor() {
    if (!validationInstance) {
      validationInstance = this;
    }
    return validationInstance;
  }

  /**
   * 1. 구분자 부분 검증
   * 기본 구분자 검증 O
   * 커스텀 구분자 지정 시 지정 양식이 잘못된 경우
   * 커스텀 구분자 지정 시 2글자 이상의 커스텀 구분자를 지정한 경우
   * 커스텀 구분자 지정 시 커스텀구분자 부분이 빈 경우
   * 커스텀 구분자 지정 시 숫자로 지정된 경우
   *
   * 2. 숫자 부분 검증
   * 음수가 있는 경우
   * 문자가 포함된 경우
   * 1000 이상의 값을 입력한 경우
   * 10개 이상의 값을 입력한 경우
   * 커스텀 구분자가 존재하지 않을 경우 기본 구분자 외의 다른 구분자가 포함된 경우
   * 커스텀 구분자가 포함되어 있을 때 지정하지 않은 다른 구분자를 사용한 경우
   */

  validate(inputValue) {
    if (!this.#validateSeparator(inputValue)) {
      return false;
    }
    return this.#validateNumber(inputValue);
  }

  // 구분자 부분을 검증한다
  #validateSeparator(inputValue) {
    // 커스텀 구분자가 없는 경우
    if (!this.#hasCustomSeparator(inputValue)) {
      if (this.#isInvalidDefaultSeparator(inputValue)) {
        throw new Error("[ERROR] 구분자가 올바르지 않습니다.");
      }
      return true;
    }

    // 커스텀 구분자가 있는 경우 검증
    const customSeparatorPart = inputValue.substring(0, 5);
    if (this.#isInvalidCustomSeparator(customSeparatorPart)) {
      throw new Error("[ERROR] 커스텀 구분자 지정 양식이 올바르지 않습니다.");
    }
    return true;
  }

  #hasCustomSeparator(inputValue) {
    const customOperator = new Parser().checkCustomOperator(inputValue);
    return !!customOperator;
  }

  /**
   * 기본 구분자 검증
   * 커스텀 구분자 지정자가 없을 때
   * , :가 아닌 다른 구분자가 있는 경우 에러륿 발생시킨다.
   */
  #isInvalidDefaultSeparator(inputValue) {
    const regex = /[^0-9,:]/;
    return regex.test(inputValue);
  }

  /**
   *  다음 정규식을 통해 /\/\/([^0-9])\\n/
   *  커스텀 구분자 지정 양식, 커스텀 구분자 글자수, 빈 값, 숫자 여부 검증
   */
  #isInvalidCustomSeparator(customOperatorPart) {
    // //a\n 양식이 맞는지 확인한다
    // 글자수 제한을 두지 않는다면 /\/\/([^0-9]+)\\n/
    const regex = /\/\/([^0-9])\\n/;
    return !regex.test(customOperatorPart);
  }

  // 숫자 부분을 검증한다
  #validateNumber(inputValue) {
    const parser = new Parser();
    const numbersPart = parser.parse(inputValue);
    if (!Array.isArray(numbersPart)) {
      throw new Error('[ERROR] 숫자 부분 파싱에 실패했습니다.');
    }

    if (this.#invalidNumberPartFormat(numbersPart)) {
      throw new Error("[ERROR] 숫자 부분에 올바르지 않은 문자가 포함되어 있습니다.");
    }

    if (this.#hasNegativeNumber(numbersPart)) {
      throw new Error("[ERROR] 입렵값에 음수가 포함될 수 없습니다.");
    }

    if (this.#invalidNumberPartValue(numbersPart)) {
      throw new Error("[ERROR] 숫자 부분에 1000 이상의 값이 포함되어 있습니다.");
    }

    if (this.#invalidNumberPartLength(numbersPart)) {
      throw new Error("[ERROR] 10개 초과하는 숫자를 입력할 수 없습니다.");
    }
    return true;
  }

  // 숫자 부분에 올바르지 않은 문자가 포함되어 있는지 확인한다
  #invalidNumberPartFormat(numbers) {
    const regex = /^[0-9]+$/;
    const isAllNumeric = numbers.every(number => regex.test(number));
    return !isAllNumeric;
  }

  // 1000 이상의 숫자가 포함되어 있는지 확인한다
  #invalidNumberPartValue(numbers) {
    const regex = /^(?:1000|[1-9]?[0-9]{1,2}|0)$/;
    return numbers.some(number => !regex.test(number));
  }

  // 숫자 부분의 길이가 10을 초과하는지 확인한다
  #invalidNumberPartLength(numbers) {
    return numbers.length > 10;
  }

  // 음수를 가지고 있는지 확인한다
  #hasNegativeNumber(numbers) {
    return !!numbers.some(number => number < 0);
  }
}
