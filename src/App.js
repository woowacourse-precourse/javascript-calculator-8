import { MissionUtils } from "@woowacourse/mission-utils";
import { parse } from "./utils/parse"

class App {
  async run() {
    // 입력 받기
    const input = await MissionUtils.Console.readLineAsync();

    // 문자열 파싱
    const result = parse(input);
    // MissionUtils.Console.print(result);
    
    // 계산

    // 출력
    MissionUtils.Console.print("결과 : ");
  }
}

export default App;
