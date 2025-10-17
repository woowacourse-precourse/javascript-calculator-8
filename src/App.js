import { Console } from '@woowacourse/mission-utils';
import StringCalculator from './StringCalculator.js';

class App {
  async run() {
    const calculator = new StringCalculator();
    const input = await calculator.inputString();

    const result = calculator.parseInput(input);
    const numbers = calculator.splitNumbers(
      result.delimiters,
      result.numberField,
    );
    const sum = calculator.calculate(numbers);
    Console.print(sum);
  }
}

export default App;
