export function validateCustomDelimiterFormat(delimiterLine) {
  if (!/^\/\/.\\n/.test(delimiterLine))
    throw new Error("[ERROR] 잘못된 구분자 지정 형식입니다.");
}

function validateIsNumeric(tokens) {
  tokens.forEach((token) => {
    if (!Number(token))
      throw new Error("[ERROR] 숫자가 아닌 값이 포함되어 있습니다.");
  });
}
