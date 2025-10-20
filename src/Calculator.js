import Parser from "./Parser.js";

export default class Calculator {
  static sum(input) {
    const numbers = Parser.parse(input);
    const total = numbers.reduce((acc, cur) => acc + cur, 0);
    return total;
  }
}
