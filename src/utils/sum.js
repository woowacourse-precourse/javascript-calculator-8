/**
 * 주어진 문자열 배열의 모든 값을 더한다.
 * - 모든 요소는 숫자여야 하며, 하나라도 숫자가 아니면 [ERROR] 숫자가 아닙니다 예외 발생
 * - 빈 배열이면 0 반환
 *
 * @param {string[]} tokens - 문자열로 구성된 숫자 배열
 * @throws {Error} [ERROR] 숫자가 아닙니다 - 요소 중 숫자로 변환할 수 없는 값이 포함된 경우
 * @returns {number} 모든 숫자의 합
 */
export function sumTokens(tokens) {
  if (!Array.isArray(tokens)) {
    throw new Error("[ERROR] 입력이 배열 형태가 아닙니다");
  }

  if (tokens.length === 0) {
    return 0;
  }

  const numbers = tokens.map((token) => {
    if (isNaN(token) || token === "") {
      throw new Error("[ERROR] 숫자가 아닙니다");
    }

    const number = Number(token);

    if (number <= 0) {
      throw new Error("[ERROR] 수는 양수만 허용됩니다");
    }
    return Number(token);
  });

  return numbers.reduce((acc, cur) => acc + cur, 0);
}
