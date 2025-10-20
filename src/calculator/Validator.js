export function validateTokens(tokens) {
  if (!Array.isArray(tokens)) {
    throw new Error("유효하지 않은 입력입니다.");
  }

  for (const t of tokens) {
    if (t === "") throw new Error("유효하지 않은 구분자 사용입니다.");

    if (!/^-?\d+$/.test(t)) throw new Error("숫자만 입력할 수 있습니다.");

    const n = Number(t);

    if (n < 0) throw new Error("음수는 허용되지 않습니다.");

    if (n === 0) throw new Error("양수만 입력할 수 있습니다.");
  }
}
