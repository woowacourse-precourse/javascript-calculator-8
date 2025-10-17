import { MissionUtils } from "@woowacourse/mission-utils";
import { parse } from "./utils/parse"
import { calculate } from "./utils/calculate";

class App {
  async run() {
    // 입력 받기
    const input = await MissionUtils.Console.readLineAsync();

    // 문자열 파싱
    const nums = parse(input);
    
    // 계산
    const res = calculate(nums);

    // 출력
    MissionUtils.Console.print("결과 : "+res);
  }
}

export default App;
