function parse_custom_expression(expression) {
  let split_idx = 0;
  let delimiter = "";
  for (let i = 2; i < expression.length; i++) {
    if (expression[i] === "n") break;
    if (expression[i] !== "\\") {
      delimiter += expression[i];
    }
    split_idx = i;
  }

  const numbers_part = expression.slice(split_idx + 2);
  const split_expression = numbers_part.split(delimiter);

  // //-\n1-2--3 -> [1,2,0,3] 예외처리 필요
  if (split_expression.includes("")) {
    throw new Error("[ERROR] 표현식이 올바르지 않습니다.");
  }

  const split_expression_convert = split_expression.map(Number);

  // //--\n1--23---4 -> [1,23,-4] 예외처리 필요
  if (
    split_expression_convert.includes(NaN) ||
    split_expression_convert.some((num) => num < 0)
  ) {
    throw new Error("[ERROR] 표현식이 올바르지 않습니다.");
  }

  return split_expression_convert;
}

export default parse_custom_expression;


