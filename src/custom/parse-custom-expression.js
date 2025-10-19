function parseCustomExpression(expression) {
  let splitIdx = 0;
  let delimiter = "";
  for (let i = 2; i < expression.length; i++) {
    if (expression[i] === "n") break;
    if (expression[i] !== "\\") {
      delimiter += expression[i];
    }
    splitIdx = i;
  }

  const NUMBERS_PART = expression.slice(splitIdx + 2);
  const SPLIT_EXPRESSION = NUMBERS_PART.split(delimiter);

  // //-\n1-2--3 -> [1,2,0,3] 예외처리 필요
  if (SPLIT_EXPRESSION.includes("")) {
    throw new Error("[ERROR] 표현식이 올바르지 않습니다.");
  }

  const SPLIT_EXPRESSION_CONVERT = SPLIT_EXPRESSION.map(Number);

  // //--\n1--23---4 -> [1,23,-4] 예외처리 필요
  if (
    SPLIT_EXPRESSION_CONVERT.includes(NaN) ||
    SPLIT_EXPRESSION_CONVERT.some((num) => num < 0)
  ) {
    throw new Error("[ERROR] 표현식이 올바르지 않습니다.");
  }

  return SPLIT_EXPRESSION_CONVERT;
}

export default parseCustomExpression;
