function check_not_custom_expression(expression) {
  const allowedPattern = /^[0-9,:;\n/]*$/;

  if (!allowedPattern.test(expression)) {
    throw new Error("[ERROR] 허용되지 않은 문자가 포함되어 있습니다.");
  }

  if (/[,;]{2,}/.test(expression)) {
    throw new Error("[ERROR] 연속된 구분자가 포함되어 있습니다.");
  }

  if (/^[,;]|[,;]$/.test(expression)) {
    throw new Error("[ERROR] 구분자로 시작하거나 끝날 수 없습니다.");
  }
}

export default check_not_custom_expression;
