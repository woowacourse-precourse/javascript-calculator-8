import Parser from "./Parser.js";
import Validator from "./Validator.js";

class Calculator {
  static sum(input) {
    if (input === '') {
      return 0;
    }

    const numbers = Parser.parse(input);
    Validator.validate(numbers);
    return numbers.reduce((acc, cur) => acc + cur, 0);
  }
}

export default Calculator;
