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
 * @function validateDefaultDelimiter
 * 기본 구분자 사용에 대한 유효성 검사를 진행합니다.
 */
export const validateDefaultDelimiter = (input) => {
  const DEFAULT_DELIMITER_PATTERN = /^[0-9\-:,\s]+$/;
  if (!DEFAULT_DELIMITER_PATTERN.test(input))
    throw new Error("[ERROR] 잘못된 구분자 형식입니다.");
};

/**
 * @function validateCustomDelimiter
 * 커스텀 구분자 사용에 대한 유효성 검사를 진행합니다.
 */
export const validateCustomDelimiter = (input) => {
  const CUSTOM_DELIMITER_PATTERN = "^\\/\\/(.+?)\\\\n\\d+(?:\\1\\d+)*$";
  const CUSTOM_DELIMITER_REGEX = new RegExp(CUSTOM_DELIMITER_PATTERN);
  if (!CUSTOM_DELIMITER_REGEX.test(input))
    throw new Error("[ERROR] 잘못된 커스텀 구분자 형식입니다.");
};

/**
 * @function sumNumbers
 * 배열의 요소를 모두 더합니다.
 */
export const sumNumbers = (numbers) => {
  return numbers.reduce((acc, cur) => acc + Number(cur), 0);
};

/**
 * @function outputResult
 * 결과를 출력합니다.
 */
export const outputResult = (result) => {
  Console.print(`결과 : ${result}`);
};

/**
 * @function extractDelimiterAndNumbers
 * 구분자와 피연산자를 분리하여 반환합니다.
 */
export const extractDelimiterAndNumbers = (input) => {
  const CUSTOM_DELIMITER_PATTERN = /^\/\/(.+)\\n(.+)$/;
  const customDelimiterMatch = input.match(CUSTOM_DELIMITER_PATTERN);

  // 구분자 문법 유효성 검사
  if (customDelimiterMatch) validateCustomDelimiter(input);
  else validateDefaultDelimiter(input);

  return {
    delimiters: customDelimiterMatch ? [customDelimiterMatch[1]] : [":", ","],
    numbers: customDelimiterMatch ? customDelimiterMatch[2] : input,
  };
};

class App {
  async run() {
    const input = await getUserInput("덧셈할 문자열을 입력해 주세요.\n");
    const trimmedInput = validateNotEmptyInput(input);

    const { delimiters, numbers } = extractDelimiterAndNumbers(trimmedInput);

    const delimiterRegex = new RegExp(`[${delimiters.join("")}]`);
    const numbersToAdd = numbers
      .split(delimiterRegex)
      .filter(Boolean)
      .map(Number);

    if (numbersToAdd.some((n) => isNaN(n) || n < 1)) {
      throw new Error(
        "[ERROR] 유효하지 않은 숫자가 포함되어 있습니다. 1 이상의 양수를 입력해주세요."
      );
    }

    // 합 계산
    const answer = sumNumbers(numbersToAdd);

    // 결과 출력
    outputResult(answer);
  }
}

export default App;
