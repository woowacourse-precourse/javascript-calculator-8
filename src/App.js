import Calculator from "./Calculator.js";
import InputView from "./InputView.js";
import OutputView from "./OutputView.js";

class App {
  async run() {
    try {
      const input = await InputView.readInput();
      const result = Calculator.sum(input);
      OutputView.printResult(result);
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }
}

export default App;
