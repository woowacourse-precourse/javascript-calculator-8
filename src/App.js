import { Console } from "@woowacourse/mission-utils";
import Calculator from "./Calculator.js";
import { ERR } from "./constants/errors.js";

class App {
  async run() {
    try {
      // 입력 받기
      const INPUT = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요."
      );
      // 계산 처리
      const RESULT = Calculator.add(INPUT);
      // 결과 출력
      Console.print(`결과 : ${RESULT}`);
    } catch (err) {
      const msg =
        err && typeof err.message === "string"
          ? err.message
          : `[ERROR] ${ERR.UNKNOWN}`;
      Console.print(msg);
      throw err;
    }
  }
}

export default App;
