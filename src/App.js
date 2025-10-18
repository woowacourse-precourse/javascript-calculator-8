import { MissionUtils } from "@woowacourse/mission-utils";
// 커스텀 구분자 기준 정의
const CUSTOM_DELIM_RE = /^\/\/(.)(?:\\n|\r?\n)(.*)$/;
const DEFAULT_DELIMS_RE = /[,:]/;
class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해주세요."
    );

    const { delimiter, body, isCustom } = this.parseHeaderOrDefault(input);
    const tokens = this.splitBody(body, delimiter);
    const numbers = this.toValidatedNumbers(tokens);

    const sum = this.sum(numbers);

    MissionUtils.Console.print(`결과 : ${sum}`);
  }

  // 헤더 파싱(커스텀 구분자/본문 추출 Or 기본)
  parseHeaderOrDefault(raw) {
    const match = raw.match(CUSTOM_DELIM_RE);
    if (!match) {
      return { delimiter: DEFAULT_DELIMS_RE, body: raw, isCustom: false };
    }
    const [, delimiter, body] = match;
    return { delimiter, body, isCustom: true };
  }

  // 구분자 기준, 토큰 반환
  splitBody(body, delimiter) {
    return body.split(delimiter);
  }

  //각 토큰 유효성 검증(양수가 아닌 값(0, 음수), 빈값, 문자 => ERROR)
  toValidatedNumbers(tokens) {
    const out = [];
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i].trim();
      if (token.length === 0) {
        throw new Error("[ERROR] 빈 값은 허용되지 않습니다.");
      }
      const n = Number(token);
      if (!Number.isInteger(n)) {
        throw new Error("[ERROR] 정수만 입력할 수 있습니다.");
      }
      if (isNaN(n)) {
        throw new Error("[ERROR] 숫자만 입력할 수 있습니다.");
      }
      if (n <= 0) {
        throw new Error("[ERROR] 양수만 입력할 수 있습니다.");
      }
      out.push(n);
    }
    return out;
  }

  // 양수인 모든 숫자의 합 return
  sum(arr) {
    return arr.reduce((acc, cur) => acc + cur, 0);
  }
}

export default App;
