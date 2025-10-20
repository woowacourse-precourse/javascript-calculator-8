import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n",
    );

    let customDelimiter;
    let numbers = input;

    const pattern = /^\/\/(.+)\\n/;
    const match = input.match(pattern);

    if (match) {
      customDelimiter = match[1];
      numbers = input.replace(pattern, "");
    }
  }
}

export default App;
