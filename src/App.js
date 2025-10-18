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
  }
}

export default App;
