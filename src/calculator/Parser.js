class Parser {
  static parse(input) {
    if (!input) return [];

    let delimiters = [",", ":"];
    let expression = input;

    const match = input.match(/^\/\/(.)\n/);
    if (match) {
      delimiters.push(match[1]);
      expression = input.slice(match[0].length);
    }

    const pattern = new RegExp(`[${delimiters.join("")}]`);
    return expression.split(pattern);
  }
}

export default Parser;
