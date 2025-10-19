function checkCustomExpression(expression) {
  const REGEX = /\\n/;
  if (!REGEX.test(expression)) {
    throw new Error("[ERROR] 커스텀 구분자가 완전하지 않습니다.");
  }
  if (expression.length <= 4) {
    throw new Error("[ERROR] 커스텀 구분자가 존재하지 않습니다.");
  }
}

export default checkCustomExpression;
