import { Console } from "@woowacourse/mission-utils";
import StringCalculator from "./StringCalculator.js";



class App {
  async run() {

    const userInput = await Console.readLineAsync("숫자 입력: \n");
 
    const calculator = new StringCalculator();
    const result = calculator.add(userInput);

    Console.print(`결과 : ${result}`);
  
    }
}

export default App;
