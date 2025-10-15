import { MissionUtils } from "@woowacourse/mission-utils";
import mySum from "./lib/mySum.js";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요. \n "
    );

    const result = mySum(input);

    MissionUtils.Console.print(`결과 : ${result}`);
  }
}

export default App;
