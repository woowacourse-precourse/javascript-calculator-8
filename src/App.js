import { Input } from "./ui/input.js";
import { Calculator } from "./feature/calculator.js";
import { Output } from "./ui/output.js";
import Parser from "./feature/parser.js";
import Validation from "./feature/validation.js";

class App {
  async run() {
    const input = new Input(new Parser, new Validation);
    const output = new Output();
    const calculator = new Calculator();

    const numbers = await input.readNumbers();
    const sum = calculator.calculate(numbers);
    output.printResult(sum);
  }
}

export default App;
