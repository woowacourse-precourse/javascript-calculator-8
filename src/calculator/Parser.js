class Parser {
  static escapeForRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  static parse(input) {
    if (!input) return [];

    let delimiters = [",", ":"];
    let expression = input;

    const m = input.match(/^\/\/(.)\n/);
    if (m) {
      delimiters.push(m[1]);
      expression = input.slice(m[0].length);
    }

    const pattern = new RegExp(
      `[${Parser.escapeForRegExp(delimiters.join(""))}]`
    );
    return expression.split(pattern);
  }
}

export default Parser;
