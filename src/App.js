import Calculator from "./Calculator.js";
import InputView from "./InputView.js";
import OutputView from "./OutputView.js";

class App {
  async run() {
    const input = await InputView.readInput();
    const result = Calculator.sum(input);
    OutputView.printResult(result);
  }
}

export default App;
