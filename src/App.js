import { Console } from "@woowacourse/mission-utils";
import StringAdditionCalculator from "../src/string-addtion-calculator.js";

class App {
  async run() {
    try {
      Console.print("덧셈할 문자열을 입력해 주세요.");

      // 숫자를 추출할 문자열 입력 받기
      const input = await Console.readLineAsync("");

      const result = StringAdditionCalculator.add(input);

      // 결과 : {합계} 형식으로 출력
      Console.print(`결과 : ${result}`);
    } catch (error) {

      // 예외 처리
      if (error.message.startsWith("[ERROR]")) {
        Console.print(error.message);
      } else {
        Console.print(`[ERROR] 시스템 오류가 발생했습니다: ${error.message}`);
      }
      throw error;
    }
  }
}

export default App;