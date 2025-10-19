import { Console } from "@woowacourse/mission-utils";
import Caculator from "./Caculator.js";
class App {
  async run() {
    try{
      const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
      const caculator = new Caculator();
      const sum = caculator.parse(input);
      Console.print(`결과 : ${sum}`);
    } catch (error) {
  
      throw error;
    }
  }
}

export default App;
