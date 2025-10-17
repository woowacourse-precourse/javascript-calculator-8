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
      const numbers = calculator.splitNumbers(
        result.delimiters,
        result.numberField,
      );
      Console.print(numbers);
      calculator.isNumbersValid(numbers);

      const sum = calculator.calculate(numbers);

      calculator.printString(sum);
    } catch (error) {
      Console.print(error);
    }
  }
}

export default App;
