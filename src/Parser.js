class Parser {
  static escapeForRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  static parse(input) {
    if (input === "") {
      return [];
    }

    return input.split(/,|:/).map((token) => Number(token.trim()));
  }
}

export default Parser;
