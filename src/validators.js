export function validateCustomDelimiterFormat(input) {
  if (!/^\/\/.\\n/.test(input))
    throw new Error("[ERROR] 잘못된 구분자 지정 형식입니다.");
}

export function validateTokens(tokens, delimiters) {
  validateAllowedDelimiters(tokens, delimiters);
  validateNonEmptySplitValues(tokens);
  validateNoNegativeNumbers(tokens);
}

function validateAllowedDelimiters(tokens, delimiters) {
  for (const token of tokens) {
    if (token.trim().length === 0) continue;

    if (!Number(token) && !delimiters.includes(token)) {
      throw new Error(
        `[ERROR] 정의되지 않은 구분자가 포함되어 있습니다: '${token}'`
      );
    }
  }
}

function validateNonEmptySplitValues(tokens) {
  for (const token of tokens) {
    if (token.trim().length === 0)
      throw new Error(
        "[[ERROR] 구분자가 연속되었거나 문자열의 시작/끝에 위치해 비어 있는 값이 있습니다."
      );
  }
}

function validateNoNegativeNumbers(tokens) {
  for (const token of tokens) {
    if (Number(token) < 0) throw new Error("[ERROR] 음수는 허용되지 않습니다.");
  }
}
