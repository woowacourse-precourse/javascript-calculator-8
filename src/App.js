import { MissionUtils } from "@woowacourse/mission-utils";
import { Calculator } from "./utils/calculator";
import { CUSTOM_SEPARATOR_CONFIG, DEFAULT_SEPARATOR } from "./utils/constant";

class App {
  constructor() {
    this.calculator = new Calculator(
      DEFAULT_SEPARATOR,
      CUSTOM_SEPARATOR_CONFIG
    );
  }

  handleInput() {
    return MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
  }

  displayResult(result) {
    MissionUtils.Console.print(`결과 : ${result}`);
  }

  async run() {
      const input = await this.handleInput();

      const result = this.calculator.calculate(input);
      this.displayResult(result);
  }
}

export default App;
