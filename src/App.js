import { MissionUtils } from '@woowacourse/mission-utils';
import Calculator from './Calculator.js';
import Input from './Input.js';

class App {
  constructor() {
    this.input = new Input();
    this.calculator = new Calculator();
  }

  async run() {
    const input = await this.input.read();
    const result = this.calculator.add(input);
    this.print(result);
  }

  print(result) {
    MissionUtils.Console.print(`결과 : ${result}`);
  }
}

export default App;
