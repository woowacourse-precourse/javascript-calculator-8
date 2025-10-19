import { MissionUtils } from "@woowacourse/mission-utils";
import checkDefaultExpression from "./default/check-default-expression.js";
import parseDefaultExpression from "./default/parse-default-expression.js";
import checkCustomExpression from "./custom/check-custom-expression.js";
import parseCustomExpression from "./custom/parse-custom-expression.js";
import addExpression from "./add-expression.js";

class App {
  async run() {
    try {
      const EXPRESSION = await MissionUtils.Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요."
      );

      let answer;
      if (EXPRESSION.startsWith("//")) {
        checkCustomExpression(EXPRESSION);
        const numbers = parseCustomExpression(EXPRESSION);
        answer = addExpression(numbers);
      } else {
        checkDefaultExpression(EXPRESSION);
        const numbers = parseDefaultExpression(EXPRESSION);
        answer = addExpression(numbers);
      }
      MissionUtils.Console.print(`결과 : ${answer}`);
    } catch (error) {
      MissionUtils.Console.print(error.message);
      throw error;
    }
  }
}

export default App;
