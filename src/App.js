import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "문자열을 입력하세요: "
    );
  }
  parseInput(input) {
    const match = input.match(/^\/\/(.)\n([\s\S]*)$/);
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
}

export default App;
