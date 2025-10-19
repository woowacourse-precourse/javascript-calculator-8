import Delimiters from '../domains/Delimiters.js';
import CUSTOM_DELIMITER_PATTERN from "../constants/customDelimiterPattern.js";

class DelimitersParser {
  parse(string) {
    const match = string.match(CUSTOM_DELIMITER_PATTERN);
    if (match) {
      return new Delimiters(match[1]);
    }
    return new Delimiters();
  }
}

export default DelimitersParser;
