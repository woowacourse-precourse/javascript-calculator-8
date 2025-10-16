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
  const split_expression = numbers_part.split(delimiter).map(Number);

  if (split_expression.includes(NaN)) {
    throw new Error("[ERROR] 표현식이 올바르지 않습니다.");
  }

  return split_expression;
}

export default parse_custom_expression;
