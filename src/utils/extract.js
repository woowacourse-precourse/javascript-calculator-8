/**
 * 문자열의 앞부분에서 //\n 패턴을 여러 번 추출한다.
 * 각 구분자는 반드시 한 문자만 허용한다.
 *
 * @param {string} input - 전체 입력 문자열
 * @returns {{ delimiters: string[], body: string }} 추출된 구분자 목록과 본문
 */
export function extractDelimiters(input) {
  const delimiters = [];
  let remaining = input;

  // 문자열 앞부분에서만 반복적으로 //\n 패턴을 찾음
  while (remaining.startsWith("//")) {
    const match = remaining.match(/^\/\/(.)\\n(.*)$/s);
    if (!match) {
      throw new Error("[ERROR] 잘못된 구분자 형식입니다");
    }

    const [, delimiter, rest] = match;

    delimiters.push(delimiter);
    remaining = rest;

    // 다음 부분이 또 //로 시작하면 루프 계속
  }

  return { delimiters, body: remaining };
}
