export function validateCustomDelimiterFormat(delimiterLine) {
  if (!/^\/\/.\\n/.test(delimiterLine))
    throw new Error("[ERROR] 잘못된 구분자 지정 형식입니다.");
}

function validateNonEmptySplitValues(tokens) {
  tokens.forEach((token) => {
    if (token.length === 0)
      throw new Error(
        "[[ERROR] 구분자가 연속되었거나 문자열의 시작/끝에 위치해 비어 있는 값이 있습니다."
      );
  });
}

function validateIsNumeric(tokens) {
  tokens.forEach((token) => {
    if (!Number(token))
      throw new Error("[ERROR] 숫자가 아닌 값이 포함되어 있습니다.");
  });
}

function validateNoNegativeNumbers(tokens) {
  tokens.forEach((token) => {
    if (Number(token) < 0) throw new Error("[ERROR] 음수는 허용되지 않습니다.");
  });
}
