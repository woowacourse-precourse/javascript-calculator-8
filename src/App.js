import { MissionUtils } from "@woowacourse/mission-utils";
import check_default_expression from "./check-default-expression.js";
import parse_default_expression from "./parse-default-expression.js";
import check_custom_expression from "./check-custom-expression.js";
import parse_custom_expression from "./parse-custom-expression.js";
import add_expression from "./add-expression.js";

class App {
  async run() {
    MissionUtils.Console.readLine(
      "덧셈할 문자열을 입력해 주세요.",
      (expression) => {
        let answer;
        if (
          expression.length >= 2 &&
          expression[0] === "/" &&
          expression[1] === "/"
        ) {
          check_custom_expression(expression);
          const numbers = parse_custom_expression(expression);
          answer = add_expression(numbers);
        } else {
          check_default_expression(expression);
          const numbers = parse_default_expression(expression);
          answer = add_expression(numbers);
        }
        console.log(`결과 : ${answer}`);
      }
    );
  }
}

export default App;
