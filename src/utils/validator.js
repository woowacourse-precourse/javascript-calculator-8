export function validateInput(inputString, separator) {
  // 음수 검사
  const hasNegative =
    (separator === '-' && /--\d+/.test(inputString)) ||
    (separator !== '-' && /-\d+/.test(inputString));
  if (hasNegative) throw new Error('[ERROR] 음수는 입력 불가입니다.');

  // 문자가 들어갔는지 검사
  if (/[a-zA-Zㄱ-ㅎ가-힣]/.test(inputString))
    throw new Error('[ERROR] 문자는 입력 불가입니다.');

  // 허용되지 않은 구분자 검사 (,나 :나 커스텀 구분자가 아닌 다른 기호가 있는 지 확인)
  if (!new RegExp(`^[${separator},:0-9]+$`).test(inputString))
    throw new Error('[ERROR] 올바른 구분자가 아닙니다.');

  // 구분자와 양수로 구성된 문자열이 아닐 경우
  if (!/[0-9]/.test(inputString))
    throw new Error('[ERROR] 숫자가 있어야 합니다.');

  return true;
}
