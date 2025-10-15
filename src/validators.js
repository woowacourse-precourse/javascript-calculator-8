export function validateCustomDelimiterFormat(delimiterLine) {
  if (!/^\/\/.\\n/.test(delimiterLine))
    throw new Error("[ERROR] 잘못된 구분자 지정 형식입니다.");
}
