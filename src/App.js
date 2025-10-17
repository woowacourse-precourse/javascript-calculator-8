import Calculator from './Calculator.js';
import Input from './Input.js';

class App {
  constructor() {
    this.input = new Input();
    this.calculator = new Calculator();
  }

  async run() {
    const input = await this.input.read();
    console.log('input', input);
  }
}

export default App;
