function check_custom_expression(expression) {
  const regex = /\\n/;
  if (!regex.test(expression)) {
    throw new Error("[ERROR] 커스텀 구분자가 완전하지 않습니다.");
  }
  if (expression.length <= 4) {
    throw new Error("[ERROR] 커스텀 구분자가 존재하지 않습니다.");
  }
}

export default check_custom_expression;
