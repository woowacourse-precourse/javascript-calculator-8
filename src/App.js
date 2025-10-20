import { Console } from "@woowacourse/mission-utils";
import { splitBySeparatrors } from "./utils/split.js";
class App {
  async run() {
    try {
      const input = await this.getInput();
      const tokenized = splitBySeparatrors(input);
      Console.print(`결과 : ${tokenized}`);
    } catch (error) {
      Console.print(error.message);
    }
  }

  async getInput() {
    return Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
  }
}

export default App;
