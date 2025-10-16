import { MissionUtils } from "@woowacourse/mission-utils";
import check_default_expression from "./check-default-expression.js";
import parse_default_expression from "./parse-default-expression.js";
import check_custom_expression from "./check-custom-expression.js";
import parse_custom_expression from "./parse-custom-expression.js";

class App {
  async run() {
    MissionUtils.Console.readLine(
      "덧셈할 문자열을 입력해 주세요.",
      (expression) => {
        if (
          expression.length >= 2 &&
          expression[0] === "/" &&
          expression[1] === "/"
        ) {
          check_custom_expression(expression);
          parse_custom_expression(expression);
        } else {
          check_default_expression(expression);
          parse_default_expression(expression);
        }
        console.log(`결과 : ${expression}`);
      }
    );
  }
}

export default App;
