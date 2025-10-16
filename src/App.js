import { MissionUtils } from "@woowacourse/mission-utils";
import check_not_custom_expression from "./check-not-custom-expression.js";
import parse_not_custom_expression from "./parse-not-custom-expression.js";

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
          return [];
        } else {
          check_not_custom_expression(expression);
          parse_not_custom_expression(expression);
        }
        console.log(`결과 : ${expression}`);
      }
    );
  }
}

export default App;
