import { Console } from "@woowacourse/mission-utils";
import { calculate } from "./Calculator.js";

class App {
  async run() {
    const input = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );

    try {
      const result = calculate(input);
      Console.print(`결과 : ${result}`);
    } catch (error) {
      throw error;
    }
  }
}

export default App;
