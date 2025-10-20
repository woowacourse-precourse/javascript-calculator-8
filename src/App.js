
import { Console } from "@woowacourse/mission-utils";

import Calculator from "./Calculator.js";
import OutputView from "./OutputView.js";

class App {
  constructor() {
    this.calculator = new Calculator();
  }

  async run() {
    const inputString = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );

    const result = this.calculator.add(inputString);
  
    OutputView.printResult(result);

  }
}

const app = new App();
app.run();

export default App;

