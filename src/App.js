import { Console } from '@woowacourse/mission-utils';
import StringCalculator from './StringCalculator.js';

class App {
  async run() {
    try {
      const calculator = new StringCalculator();
      const input = await calculator.inputString();

      if (!input) {
        calculator.printString('0');
        return;
      }

      const result = calculator.parseInput(input);
      const numberString = calculator.splitNumbers(
        result.delimiters,
        result.numberField,
      );
      calculator.validateNumbers(numberString);

      const sum = calculator.calculate(numberString);

      calculator.printString(sum);
    } catch (error) {
      throw error;
    }
  }
}

export default App;
