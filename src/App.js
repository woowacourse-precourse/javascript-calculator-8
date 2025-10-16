import { MissionUtils } from "@woowacourse/mission-utils";

// 에러 메시지 상수
const ERROR_MESSAGES = {
  NULL_OR_UNDEFINED: "[ERROR] 입력값이 null 또는 undefined입니다.",
  INVALID_INPUT_TYPE: "[ERROR] 입력값은 문자열이어야 합니다.",
  MISSING_CUSTOM_SEPARATOR_FORMAT:
    "[ERROR] 커스텀 구분자 형식이 올바르지 않습니다. (\\n 누락)",
  EMPTY_CUSTOM_SEPARATOR: "[ERROR] 커스텀 구분자는 비어있을 수 없습니다.",
  START_WITH_SEPARATOR: "[ERROR] 구분자로 시작할 수 없습니다.",
  END_WITH_SEPARATOR: "[ERROR] 구분자로 끝날 수 없습니다.",
  CONTINUED_SEPARATOR: "[ERROR] 연속된 구분자가 있습니다.",
  CONTAIN_SPACE: "[ERROR] 공백이 포함되어 있습니다.",
  CANNOT_CONVERT_TO_NUMBER: "[ERROR] 숫자로 변환할 수 없는 값입니다.",
  NOT_POSITIVE_NUMBER: "[ERROR] 양수만 입력 가능합니다.",
};

class App {
  async run() {
    try {
      const input = await MissionUtils.Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n"
      );
      // 입력값 검증
      this.validateInput(input);

      // 구분자 배열 선언 및 커스텀 구분자 선별
      const separatorArray = [":", ","];
      let targetInput = this.addCustomSeparator(input, separatorArray);

      // 계산
      const result = this.calculate(targetInput, separatorArray);

      MissionUtils.Console.print(`결과 : ${result}`);
    } catch (error) {
      MissionUtils.Console.print(error.message);
      throw error;
    }
  }

  // 커스텀 구분자 선별
  addCustomSeparator(input, separatorArray) {
    if (!input.startsWith("//")) {
      return input;
    }
    const customSeparatorEndIndex = input.indexOf("\\n");

    // "//"는 있지만 "\n"이 없는 경우
    if (customSeparatorEndIndex === -1) {
      throw new Error(ERROR_MESSAGES.MISSING_CUSTOM_SEPARATOR_FORMAT);
    }
    const customSeparator = input.substring(2, customSeparatorEndIndex);

    if (!customSeparator) {
      throw new Error(ERROR_MESSAGES.EMPTY_CUSTOM_SEPARATOR);
    }

    separatorArray.push(customSeparator);
    return input.substring(customSeparatorEndIndex + 2);
  }

  // 계산기
  calculate(input, separatorArray) {
    if (input === "") {
      return 0;
    }

    // 형식 검증
    this.validateFormat(input, separatorArray);

    let processedInput = input;

    // 구분자 배열의 첫번째로 통일
    separatorArray.forEach((separator) => {
      processedInput = processedInput.split(separator).join(separatorArray[0]);
    });

    const numbers = processedInput.split(separatorArray[0]);

    const sum = numbers.reduce((acc, number) => {
      // 숫자 검증
      const num = this.validateNumber(number);
      return acc + num;
    }, 0);

    return sum;
  }

  // 입력값 검증
  validateInput(input) {
    if (input === null || input === undefined) {
      throw new Error(ERROR_MESSAGES.NULL_OR_UNDEFINED);
    }

    if (typeof input !== "string") {
      throw new Error(ERROR_MESSAGES.INVALID_INPUT_TYPE);
    }
  }

  // 형식 검증
  validateFormat(input, separatorArray) {
    // 첫 시작이 구분자인지 체크
    if (separatorArray.some((separator) => input.startsWith(separator))) {
      throw new Error(ERROR_MESSAGES.START_WITH_SEPARATOR);
    }

    // 마지막이 구분자인지 체크
    if (separatorArray.some((separator) => input.endsWith(separator))) {
      throw new Error(ERROR_MESSAGES.END_WITH_SEPARATOR);
    }
  }

  // 숫자 검증
  validateNumber(value) {
    // 연속 구분자 검증 (구분자가 연속될 경우 빈 문자열)
    if (value === "") {
      throw new Error(ERROR_MESSAGES.CONTINUED_SEPARATOR);
    }

    // 공백 포함 검증
    if (value.includes(" ")) {
      throw new Error(ERROR_MESSAGES.CONTAIN_SPACE);
    }

    // 숫자 변환 불가 검증 (고도화)
    if (String(Number(value)) !== value) {
      throw new Error(ERROR_MESSAGES.CANNOT_CONVERT_TO_NUMBER);
    }

    const number = parseInt(value, 10);

    // 양수가 아닌 경우
    if (number <= 0) {
      throw new Error(ERROR_MESSAGES.NOT_POSITIVE_NUMBER);
    }

    return number;
  }
}

export default App;
