import Calculator from "../models/Calculator.js";
import CalculatorView from "../views/CalculatorView.js";

class CalculatorController {
  async run() {
    try {
      const input = await CalculatorView.readInput();
      const result = Calculator.calculate(input);
      CalculatorView.printResult(result);
    } catch (error) {
      CalculatorView.printError(error.message);
    }
  }
}

export default CalculatorController;
