import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
    const result = this.calculate(input);
    MissionUtils.Console.print(`결과 : ${result}`);
  }
  parseInput(input) {
    const match = input.match(/^\/\/(.)\\n([\s\S]*)$/);
    if (match) {
      const customSep = match[1];
      const body = match[2];
      const sep = new RegExp(`[,:${this.escapeForRegex(customSep)}]`);
      return { sep, body };
    } else return { sep: /[,:]/, body: input };
  }
  // 정규 표현식에서 특수 문자를 이스케이프 처리
  escapeForRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  calculate(input) {
    if (input == null || input === "") return 0;
    const { sep, body } = this.parseInput(input);
    const nums = this.validateInput(sep, body);
    return nums.reduce((acc, cur) => acc + cur, 0);
  }
  validateInput(sep, body) {
    const tokens = body.split(sep);
    const nums = tokens.map((t) => {
      if (!/^\d+$/.test(t)) throw new Error("[ERROR] 숫자만 입력해야 합니다.");
      const n = Number(t);
      if (n < 0) throw new Error("[ERROR] 음수는 허용되지 않습니다.");
      return n;
    });
    return nums;
  }
}

export default App;
