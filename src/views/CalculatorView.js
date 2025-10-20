import { Console } from "@woowacourse/mission-utils";

class CalculatorView {
  static async readInput() {
    const input = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
    return input;
  }

  static printResult(result) {
    Console.print(`결과 : ${result}`);
  }

  static printError(errorMessage) {
    Console.print(errorMessage);
  }
}

export default CalculatorView;
