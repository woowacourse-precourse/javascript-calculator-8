function parse_not_custom_expression(expression) {
  const split_numbers = [];
  let num = "";

  for (const ch of expression) {
    if (ch === "," || ch === ";") {
      if (num) split_numbers.push(Number(num));
      num = "";
    } else {
      num += ch;
    }
  }

  if (num) split_numbers.push(Number(num));
  if (split_numbers.length === 0) split_numbers.push(0);
  return split_numbers;
}

export default parse_not_custom_expression;
