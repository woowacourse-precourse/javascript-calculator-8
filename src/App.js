import { Console } from "@woowacourse/mission-utils";
import Calculator from "./Calculator.js";

class App {
  async run() {
    try {
      // 입력 받기
      const input = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요."
      );
      // 계산 처리
      const sum = Calculator.add(input);
      // 결과 출력
      Console.print(`결과: ${sum}`);
    } catch (err) {
      console.print(err?.message ?? "[ERROR] 알 수 없는 오류가 발생했습니다.");
    }
  }
}

export default App;
