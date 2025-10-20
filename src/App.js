import { Calculator } from "./calculator/calculator";
import {
  CUSTOM_SEPARATOR_CONFIG,
  DEFAULT_SEPARATOR,
} from "./calculator/constant";
import { Helper } from "./utils/helper";

class App {
  async run() {
    const helper = new Helper();
    const calculator = new Calculator(
      DEFAULT_SEPARATOR,
      CUSTOM_SEPARATOR_CONFIG
    );

    try {
      const input = await helper.handleInput(
        "덧셈할 문자열을 입력해 주세요.\n"
      );
      const result = calculator.calculate(input);
      helper.handleOutput(`결과 : ${result}`);
    } catch (error) {
      helper.handleError(error);
    }
  }
}

export default App;
