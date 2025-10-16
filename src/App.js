import { MissionUtils } from "@woowacourse/mission-utils";
import check_default_expression from "./default/check-default-expression.js";
import parse_default_expression from "./default/parse-default-expression.js";
import check_custom_expression from "./custom/check-custom-expression.js";
import parse_custom_expression from "./custom/parse-custom-expression.js";
import add_expression from "./add-expression.js";

class App {
  async run() {
    try {
      const expression = await MissionUtils.Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요."
      );

      let answer;
      if (expression.startsWith("//")) {
        check_custom_expression(expression);
        const numbers = parse_custom_expression(expression);
        answer = add_expression(numbers);
      } else {
        check_default_expression(expression);
        const numbers = parse_default_expression(expression);
        answer = add_expression(numbers);
      }
      MissionUtils.Console.print(`결과 : ${answer}`);
    } catch (error) {
      MissionUtils.Console.print(error.message);
      throw error;
    }
  }
}

export default App;
