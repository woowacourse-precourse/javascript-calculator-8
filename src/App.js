import { Console } from "@woowacourse/mission-utils";
import calculate from "./calculator.js";

class App {
  async run() {
    const input = await Console.readLineAsync(
      "덧셈할 문자열을 입력해주세요.\n"
    );
    const result = calculate(input);
  }
}

export default App;
