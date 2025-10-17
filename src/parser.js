import { validateCustomDelimiterFormat } from "./validators.js";

export function parseInput(input) {
  let customDelimiter = null;
  let expression = input;

  if (!input.startsWith("//")) return { customDelimiter, expression };

  validateCustomDelimiterFormat(input);
  const matched = input.match(/^\/\/(.)\n([\s\S]*)$/);

  customDelimiter = matched[1];
  expression = matched[2];
  return { customDelimiter, expression };
}
