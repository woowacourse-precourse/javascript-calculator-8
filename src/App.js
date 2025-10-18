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
 * @function outputResult
 * 결과를 출력합니다.
 */
export const outputResult = (result) => {
  Console.print(`결과 : ${result}`);
};

class App {
  async run() {
    const input = await getUserInput("덧셈할 문자열을 입력해 주세요.\n");
    Console.print(input);
  }
}

export default App;
