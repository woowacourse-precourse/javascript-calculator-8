import { Console } from "@woowacourse/mission-utils";
import StringCalculator from "./StringCalculator.js";

class App {
  async run() {

    const userInput = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요. ");
    
    try {
      const calculator = new StringCalculator();
      const result = calculator.add(userInput);
      Console.print(`결과 : ${result}`);

    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  
    }
}

export default App;
