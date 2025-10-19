import Calculator from '../models/Calculator.js';
import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';
import { validateInputFormat } from '../utils/validators.js';

class CalculatorController {
  #calculator;
  #inputView;
  #outputView;

  constructor() {
    this.#calculator = new Calculator();
    this.#inputView = new InputView();
    this.#outputView = new OutputView();
  }

  async start() {
    try {
      const string = await this.#inputView.readString();
      validateInputFormat(string);
      const result = this.#calculator.calculate(string);
      this.#outputView.printResult(result);
    } catch (error) {
      this.#outputView.printError(error.message);
      throw error;
    }
  }
}

export default CalculatorController;
