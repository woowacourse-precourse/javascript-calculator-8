import Parser from "./Parser.js";

export function calculateSum(input) {
  if (input == null) throw new Error("입력이 필요합니다.");
  if (input === "") return 0;

  const tokens = Parser.parse(input);
  return tokens.reduce((sum, t) => sum + Number(t), 0);
}
