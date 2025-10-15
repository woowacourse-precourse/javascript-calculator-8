import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {

    const userInput = await Console.readLineAsync("숫자 입력: \n");
    


    Console.print(`결과 : ${userInput}`)
  
    }
}

export default App;
