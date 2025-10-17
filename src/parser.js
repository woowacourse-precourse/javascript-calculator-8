import { validateCustomDelimiterFormat, validateTokens } from "./validators.js";

export function parseInput(input) {
  let customDelimiter = null;
  let expression = input;

  if (!input.startsWith("//")) return { customDelimiter, expression };

  validateCustomDelimiterFormat(input);

  const matched = input.match(/^\/\/(.)\\n([\s\S]*)$/);
  customDelimiter = matched[1];
  expression = matched[2];
  return { customDelimiter, expression };
}

export function splitByDelimiters(expression, delimiters) {
  const delimiterRegex = new RegExp(
    `[${delimiters.map(escapeRegex).join("")}]`
  );
  const tokens = expression.split(delimiterRegex);

  validateTokens(tokens, delimiters);

  return tokens.map(Number);
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
