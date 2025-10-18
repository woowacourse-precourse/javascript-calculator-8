import Parser from "./Parser.js";

class Calculator {
  static sum(input) {
    if (input === '') {
      return 0;
    }
    
    const numbers = Parser.parse(input);
    return numbers.reduce((acc, cur) => acc + cur, 0);
  }
}

export default Calculator;
