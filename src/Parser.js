class Parser {
  static escapeForRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  static parse(input) {
    if (input === "") {
      return [];
    }

    const customDelimMatch = input.match(/^\/\/(.+?)(?:\\n|\n)(.*)$/);
    if (customDelimMatch) {
      const [, customDelimiter, numbersPart] = customDelimMatch;
      const safeDelim = Parser.escapeForRegExp(customDelimiter);
      const tokens = numbersPart.split(new RegExp(safeDelim));
      return tokens.map((token) => Number(token.trim()));
    }
    
    return input.split(/,|:/).map((token) => Number(token.trim()));
  }
}

export default Parser;
