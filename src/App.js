import { Console } from "@woowacourse/mission-utils";
import {
  DEFAULT_DELIMITERS,
  DEFAULT_DELIMITER_VALIDATION_PATTERN,
  CUSTOM_DELIMITER_VALIDATION_PATTERN,
  CUSTOM_DELIMITER_EXTRACT_PATTERN,
  INPUT_MESSAGES,
  ERROR_MESSAGES,
  OUTPUT_MESSAGES,
} from "./constants.js";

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
  if (input.trim() === "") throw new Error(ERROR_MESSAGES.EMPTY_INPUT);
  return input.trim();
};

/**
 * @function validateDefaultDelimiter
 * 기본 구분자 사용에 대한 유효성 검사를 진행합니다.
 */
export const validateDefaultDelimiter = (input) => {
  if (!DEFAULT_DELIMITER_VALIDATION_PATTERN.test(input))
    throw new Error(ERROR_MESSAGES.INVALID_DEFAULT_DELIMITER);
};

/**
 * @function validateCustomDelimiter
 * 커스텀 구분자 사용에 대한 유효성 검사를 진행합니다.
 */
export const validateCustomDelimiter = (input) => {
  const CUSTOM_DELIMITER_REGEX = new RegExp(
    CUSTOM_DELIMITER_VALIDATION_PATTERN
  );
  if (!CUSTOM_DELIMITER_REGEX.test(input))
    throw new Error(ERROR_MESSAGES.INVALID_CUSTOM_DELIMITER);
};

/**
 * @function validateNumbers
 * 피연산자에 대한 유효성 검사를 진행합니다.
 */
const validateNumbers = (numbers) => {
  numbers.map((number) => {
    if (isNaN(number) || number < 0)
      throw new Error(ERROR_MESSAGES.INVALID_NUMBER);
  });
};

/**
 * @function extractDelimiterAndNumbers
 * 구분자와 피연산자를 분리하여 반환합니다.
 */
export const extractDelimiterAndNumbers = (input) => {
  const customDelimiterMatch = input.match(CUSTOM_DELIMITER_EXTRACT_PATTERN);

  if (customDelimiterMatch) validateCustomDelimiter(input);
  else validateDefaultDelimiter(input);

  if (customDelimiterMatch) {
    return {
      delimiters: [customDelimiterMatch[1]],
      numbers: customDelimiterMatch[2],
    };
  }

  return {
    delimiters: DEFAULT_DELIMITERS,
    numbers: input,
  };
};

/**
 * @function parseNumbers
 * 구분자를 이용해 피연산자 문자열을 숫자 배열로 변환합니다.
 */
const parseNumbers = (numbers, delimiters) => {
  const delimiterRegex = new RegExp(`[${delimiters.join("")}]`);
  return numbers.split(delimiterRegex).filter(Boolean).map(Number);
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
  Console.print(`${OUTPUT_MESSAGES.RESULT}${result}`);
};

class App {
  async run() {
    const input = await getUserInput(INPUT_MESSAGES.PROMPT);
    const trimmedInput = validateNotEmptyInput(input);
    const { delimiters, numbers } = extractDelimiterAndNumbers(trimmedInput);

    const numbersToAdd = parseNumbers(numbers, delimiters);
    validateNumbers(numbersToAdd);

    const answer = sumNumbers(numbersToAdd);
    const formattedAnswer = Number(answer.toFixed(4));
    outputResult(formattedAnswer);
  }
}

export default App;
