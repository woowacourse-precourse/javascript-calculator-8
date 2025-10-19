import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync("덧셈할 문자열을 입력해주세요.\n");
    MissionUtils.Console.print(`입력값: ${input}`);
  }
}

export default App;
