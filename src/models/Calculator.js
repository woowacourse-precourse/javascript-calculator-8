import DelimitersParser from './DelimitersParser';
import DelimiterPrefixRemover from './DelimiterPrefixRemover';
import NumbersParser from './NumbersParser';

class Calculator {
  #delimitersParser;
  #delimiterPrefixRemover;
  #numbersParser;

  constructor() {
    this.#delimitersParser = new DelimitersParser();
    this.#delimiterPrefixRemover = new DelimiterPrefixRemover();
    this.#numbersParser = new NumbersParser();
  }

  calculate(input) {
    if (input === '') {
      return 0;
    }
    const delimiters = this.#delimitersParser.parse(input);
    const calculationString = this.#delimiterPrefixRemover.removePrefix(input);
    const numbers = this.#numbersParser.parse(
      calculationString,
      delimiters.getDelimiters(),
    );
    return numbers.getSum();
  }
}

export default Calculator;
