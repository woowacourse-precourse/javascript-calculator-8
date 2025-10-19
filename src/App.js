import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync("문자열을 입력하세요: ") 

    const value = input === '' ? 0 : input;
  }
}

export default App;
