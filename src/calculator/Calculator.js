import Parser from "./Parser.js";
import { validateTokens } from "./Validator.js";

export function calculateSum(input) {
  if (input == null) throw new Error("입력이 필요합니다.");
  if (input === "") return 0;

  const normalized = String(input).replace(/\\n/g, "\n");

  const tokens = Parser.parse(normalized);
  validateTokens(tokens);

  return tokens.reduce((sum, t) => sum + Number(t), 0);
}
