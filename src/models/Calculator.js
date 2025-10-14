import DelimitersParser from './DelimitersParser.js';
import StringProcessor from './StringProcessor.js';

class Calculator {
  #delimitersParser;
  #stringProcessor;

  constructor() {
    this.#delimitersParser = new DelimitersParser();
    this.#stringProcessor = new StringProcessor();
  }

  calculate(input) {
    if (input === '') {
      return 0;
    }
    const delimiters = this.#delimitersParser.parse(input);
    const calculationString = this.#stringProcessor.removeDelimiterPrefix(input);
    const numbers = this.#stringProcessor.parseNumbers(
      calculationString,
      delimiters.getDelimiters(),
    );
    return numbers.getSum();
  }
}

export default Calculator;
