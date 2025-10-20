class Parser {
  static parse(input) {
    if (!input) return [];

    const delimiters = [",", ":"];
    const pattern = new RegExp(`[${delimiters.join("")}]`);
    return input.split(pattern);
  }
}

export default Parser;
