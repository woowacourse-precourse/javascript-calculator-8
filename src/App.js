import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n",
    );

    let customDelimiter;
    let target = input;

    const pattern = /^\/\/(.+)\\n/;
    const match = input.match(pattern);

    if (match) {
      customDelimiter = match[1];
      target = input.replace(pattern, "");
    }

    const allowedDelimiters = [",", ":", customDelimiter].filter(Boolean);
    const allowedPattern = new RegExp(`^[0-9${allowedDelimiters.join("")}]+$`);

    if (!allowedPattern.test(target)) {
      throw new Error(
        "[ERROR] 합의되지 않은 구분자나 문자가 포함되어 있습니다.",
      );
    }

    const splitPattern = new RegExp(`[${allowedDelimiters.join("")}]`);
    const tokens = target.split(splitPattern);
    for (const token of tokens) {
      if (token && Number(token) <= 0) {
        throw new Error("[ERROR] 0 또는 음수는 입력할 수 없습니다.");
      }
    }

    const numbers = tokens.map(Number);

    const result = numbers.reduce((acc, cur) => acc + cur, 0);

    MissionUtils.Console.print(`결과 : ${result}`);
  }
}

export default App;
