import { MissionUtils } from "@woowacourse/mission-utils";
import check_expression from "./expression-check.js";

class App {
  async run() {
    MissionUtils.Console.readLine("덧셈할 문자열을 입력해 주세요.", (expression) => {
      check_expression(expression);
      console.log(`결과 : ${expression}`);
    });
  }
}

export default App;
