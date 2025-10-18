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
 * @function validateDefaultDelimiter
 * 기본 구분자가 사용에 대한 유효성 검사를 진행합니다.
 */
export const validateDefaultDelimiter = (input) => {
  const DEFAULT_DELIMITER_PATTERN = /^\d+([,:]\d+)*$/;
  if (!DEFAULT_DELIMITER_PATTERN.test(input))
    throw new Error("[ERROR] 유효하지 않은 문자가 포함되어 있습니다.");
};

/**
 * @function parseNumbers
 * 계산할 피연산자를 배열로 추출합니다.
 */
export const parseNumbers = (delimiter, input) => {
  return input.split(delimiter);
};

/**
 * @function validatePositiveNumbers
 * 계산할 피연산자의 유효성 검사를 진행합니다.
 */
export const validatePositiveNumbers = (numbers) => {
  numbers.map((number) => {
    if (number < 1)
      throw new Error(
        "[ERROR] 유효하지 않은 숫자가 포함되어 있습니다. 양수를 입력해주세요."
      );
  });
};

/**
 * @function validateCustomDelimiter
 * 커스텀 구분자가 사용에 대한 유효성 검사를 진행합니다.
 */
export const validateCustomDelimiter = (input) => {
  const CUSTOM_DELIMITER_PATTERN = "^\\/\\/(.+?)\\\\n\\d+(?:\\1\\d+)*$";
  const CUSTOM_DELIMITER_REGEX = new RegExp(CUSTOM_DELIMITER_PATTERN);
  if (!CUSTOM_DELIMITER_REGEX.test(input))
    throw new Error("[ERROR] 유효하지 않은 문자가 포함되어 있습니다.");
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

class App {
  async run() {
    const input = await getUserInput("덧셈할 문자열을 입력해 주세요.\n");
    const trimmedInput = validateNotEmptyInput(input);

    // 기본/커스텀 케이스 구분
    const isDefaultCase = isDefaultDelimiterCase(trimmedInput);

    // 커스텀 구분자 추출
    let customDelimiter;
    if (!isDefaultCase) {
      customDelimiter = getCustomDelimiter(input);
    }

    // 구분자 사용 방법의 유효성 검사
    if (isDefaultCase) validateDefaultDelimiter(trimmedInput);
    else validateCustomDelimiter(trimmedInput);

    // 계산할 피연산자 추출
    let numbers = [];
    if (isDefaultCase) {
      numbers = parseNumbers(/[,:]/, trimmedInput);
    } else {
      const splitInput = trimmedInput.split(/\\n/);
      numbers = parseNumbers(customDelimiter, splitInput[1]);
    }

    // 피연산자의 유효성 검사
    validatePositiveNumbers(numbers);

    // 합 계산
    const answer = sumNumbers(numbers);

    // 결과 출력
    outputResult(answer);
  }
}

export default App;
