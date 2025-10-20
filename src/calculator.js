import { parseInput, splitByDelimiters } from "./parser.js";

const delimiters = [",", ":"];

function calculate(input) {
  const { customDelimiter, expression } = parseInput(input);

  if (customDelimiter !== null) delimiters.push(customDelimiter);

  const numbers = splitByDelimiters(expression, delimiters);
  return numbers.reduce((acc, num) => acc + num, 0);
}

export default calculate;
