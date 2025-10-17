import { Console } from '@woowacourse/mission-utils';
import StringCalculator from './StringCalculator.js';

class App {
  async run() {
    const calculator = new StringCalculator();
    const input = await calculator.inputString();

    const result = calculator.parseInput(input);
    Console.print(`${result.delimiters} \n${result.numberField}`);
  }
}

export default App;
