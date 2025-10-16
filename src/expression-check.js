function check_expression(expression) {
  const invalidPattern = /[a-zA-Z가-힣]/;

  if (invalidPattern.test(expression)) {
    throw new Error("[ERROR] 한글이나 영어는 입력할 수 없습니다.");
  }
  if (expression.length > 100) {
    throw new Error("[ERROR] 최대 100자 이하의 수식을 입력해주세요.");
  }
}
export default check_expression;