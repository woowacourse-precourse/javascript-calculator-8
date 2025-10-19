export function parseNumbers(inputString, separator) {
  // 커스텀 구분자와 기본 구분자를 합친 최종 구분자로 문자열 자르기
  const resultArr = inputString.split(new RegExp(`[${separator},:]`));

  // 연속된 구분자 검사 (ex. 1,,2)
  if (resultArr.includes('')) throw new Error('[ERROR] 올바른 구분자가 아닙니다.');

  return resultArr.map(num => parseInt(num));
}

export function sumNumbers(numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}
