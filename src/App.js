import { MissionUtils } from "@woowacourse/mission-utils";
import { parse } from "./utils/parse.js"
import { calculate } from "./utils/calculate.js";

class App {
  async run() {
    // 입력 받기
    const input = await MissionUtils.Console.readLineAsync("덧셈할 문자열을 입력해 주세요.");

    // 문자열 파싱
    const nums = parse(input);
    
    // 계산
    const res = calculate(nums);

    // 출력
    MissionUtils.Console.print("결과 : "+res);
  }
}

export default App;
