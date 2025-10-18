import Numbers from '../domains/Numbers';
import { validateNumericValue } from '../utils/validators';

class NumbersParser {
  parse(string, delimiters) {
    const delimiterPattern = new RegExp(`[${delimiters.join('')}]`);
    const tokens = string.split(delimiterPattern);
    const parsedNumbers = tokens.map((token) => {
      validateNumericValue(token);
      return Number(token);
    });
    return new Numbers(parsedNumbers);
  }
}

export default NumbersParser;
