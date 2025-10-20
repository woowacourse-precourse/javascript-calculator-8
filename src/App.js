import { Console } from "@woowacourse/mission-utils";
import userInput from "./userInput.js";
import setSeperator from "./setSeperator.js";
import getResult from "./getResult.js";
class App {
  async run() {
    try {
      // 사용자 입력
      const input = await userInput();
      // 구분자 확정
      const separator = setSeperator(input);
      // 구분자로 문자열 나눔
      const Number = getResult(separator, input);
      Console.print(`결과 : ${Number}`);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
