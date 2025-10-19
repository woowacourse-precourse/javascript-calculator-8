function parseDefaultExpression(expression) {
  const SPLIT_NUMBERS = [];
  let num = "";

  for (const CH of expression) {
    if (CH === "," || CH === ";") {
      if (num) SPLIT_NUMBERS.push(Number(num));
      num = "";
    } else {
      num += CH;
    }
  }

  if (num) SPLIT_NUMBERS.push(Number(num));
  if (SPLIT_NUMBERS.length === 0) SPLIT_NUMBERS.push(0);
  return SPLIT_NUMBERS;
}

export default parseDefaultExpression;
