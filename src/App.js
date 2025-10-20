import { Console } from "@woowacourse/mission-utils";
import { splitBySeparatrors } from "./utils/split.js";
import { sumTokens } from "./utils/sum.js";
import { extractDelimiters } from "./utils/extract.js";
class App {
  async run() {
    try {
      const input = await this.getInput();
      const { delimiters, body } = extractDelimiters(input);
      const tokenized = splitBySeparatrors(body, [",", ":", ...delimiters]);
      const sum = sumTokens(tokenized);
      Console.print(`결과 : ${sum}`);
    } catch (error) {
      Console.print(error.message);
    }
  }

  async getInput() {
    return Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
  }
}

export default App;
