import Delimiters from '../domains/Delimiters.js';

class DelimitersParser {
  parse(string) {
    const match = string.match(/^\/\/(.)\\n/);
    if (match) {
      return new Delimiters(match[1]);
    }
    return new Delimiters();
  }
}

export default DelimitersParser;
