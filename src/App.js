import { Console } from "@woowacourse/mission-utils";

/**
 * @function getUserInput
 * 사용자에게 입력을 받습니다.
 */
export const getUserInput = (message) => {
  const input = Console.readLineAsync(message);
  return input;
};

/**
 * @function validateNotEmptyInput
 * 입력된 값이 비어있는지 확인합니다.
 */
export const validateNotEmptyInput = (input) => {
  if (input.trim() === "")
    throw new Error(
      "[ERROR] 입력값이 비어 있습니다. 계산할 문자열을 입력해주세요."
    );
  return input.trim();
};

/**
 * @function isDefaultDelimiterCase
 * 기본 구분자 / 커스텀 구분자 케이스를 구분합니다.
 * - 기본 구분자 case : true 반환
 * - 커스텀 구분자 case : false 반환
 */
export const isDefaultDelimiterCase = (input) => {
  const DEFAULT_DELIMITER_PATTERN = /^[0-9,:]+$/;

  if (DEFAULT_DELIMITER_PATTERN.test(input)) return true;
  return false;
};

/**
 * @function getCustomDelimiter
 * 커스텀 구분자를 추출하여 반환합니다.
 */
export const getCustomDelimiter = (input) => {
  const CUSTOM_DELIMITER_PATTERN = /^\/\/(.+)\\n+/;
  const match = input.match(CUSTOM_DELIMITER_PATTERN);
  if (!match) throw new Error("[ERROR] 구분자 사용 형식이 올바르지 않습니다.");
  const customDelimiter = match[1];
  return customDelimiter;
};

/**
 * @function outputResult
 * 결과를 출력합니다.
 */
export const outputResult = (result) => {
  Console.print(`결과 : ${result}`);
};

class App {
  async run() {
    const input = await getUserInput("덧셈할 문자열을 입력해 주세요.\n");
    const trimmedInput = validateNotEmptyInput(input);

    const isDefaultCase = isDefaultDelimiterCase(trimmedInput);

    let customDelimiter;
    if (!isDefaultCase) {
      customDelimiter = getCustomDelimiter(input);
    }
  }
}

export default App;
