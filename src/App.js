import { Console } from "@woowacourse/mission-utils";
import { add } from "./calculator.js";

class App {
  async run() {
    try {
      const input = await Console.readLineAsync("문자열을 입력해주세요.\n");

      const result = add(input);
      Console.print(`결과:${result}`);
    } catch (error) {
      if (error.message.startsWith("[ERROR]")) {
        Console.print(error.message);
      }
    }
  }
}

export default App;
