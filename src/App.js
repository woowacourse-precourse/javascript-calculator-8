import InputView from "./view/InputView.js";
import OutputView from "./view/OutputView.js";
import Calculator from "./Calculator.js";
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      const input = await InputView.read();
      const result = Calculator.sum(input);
      OutputView.result(result);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
