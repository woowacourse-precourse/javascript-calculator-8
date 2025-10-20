/**
 * 문자열을 기본 구분자(`,` 또는 `:`) 또는 사용자 정의 구분자로 분리한다.
 *
 * ### 동작 규칙
 * - 입력이 `null` 또는 `undefined`일 경우 `[ERROR] 입력이 없습니다` 예외를 발생시킨다.
 * - 입력이 빈 문자열(`""`)인 경우 빈 배열(`[]`)을 반환한다.
 * - 문자열 내부에 공백(스페이스, 탭, 줄바꿈 등)이 포함되어 있으면 `[ERROR] 공백은 허용되지 않습니다` 예외를 발생시킨다.
 * - 기본 구분자는 `,` 와 `:`이며, `separators` 인자를 통해 커스텀 구분자를 추가할 수 있다.
 * - 중복된 구분자는 자동으로 처리되며, 문자열 끝의 구분자는 무시된다.
 *
 * ### 예시
 * ```js
 * splitBySeparatrors("1,2:3");                   // ["1", "2", "3"]
 * splitBySeparatrors("1,2;3:4|5", [",", ";", ":", "|"]); // ["1", "2", "3", "4", "5"]
 * splitBySeparatrors("");                        // []
 * splitBySeparatrors("1, 2,3");                  // throws [ERROR] 공백은 허용되지 않습니다
 * splitBySeparatrors(null);                      // throws [ERROR] 입력이 없습니다
 * ```
 *
 * @param {string|null|undefined} input - 구분자로 나눌 입력 문자열
 * @param {string[]} [separators=[",", ":"]] - 기본 구분자 외에 사용할 커스텀 구분자 배열
 * @throws {Error} `[ERROR] 입력이 없습니다` - 입력이 `null` 또는 `undefined`인 경우
 * @throws {Error} `[ERROR] 공백은 허용되지 않습니다` - 입력 또는 토큰에 공백이 포함된 경우
 * @returns {string[]} 구분자로 분리된 문자열 배열 (빈 문자열 입력 시 빈 배열)
 */
export function splitBySeparatrors(input, separators = [",", ":"]) {
  if (input === null || input === undefined) {
    throw new Error("[ERROR] 입력이 없습니다");
  }

  if (input === "") {
    return [];
  }

  const regex = new RegExp(`[${separators.join("")}]`);

  const tokens = input.split(regex).filter((token) => token !== "");
  const hasWhitespace = tokens.some((token) => /\s/.test(token));
  if (hasWhitespace) {
    throw new Error("[ERROR] 공백은 허용되지 않습니다");
  }

  // 문자열 끝에 구분자가 있는 경우 빈 토큰 제거
  if (tokens && tokens.at(-1) === "") {
    tokens.pop();
  }

  return tokens;
}
