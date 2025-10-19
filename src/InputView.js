import { Console } from "@woowacourse/mission-utils";

class InputView {
  static async readInput() {
    Console.print('덧셈할 문자열을 입력해 주세요.');
    const input = await Console.readLineAsync('');
    return input;
  }
}

export default InputView;