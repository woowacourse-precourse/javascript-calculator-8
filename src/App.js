import { Console } from "@woowacourse/mission-utils";
import userInput from "./userInput.js";
import setSeperator from "./setSeperator.js";
import getResult from "./getResult.js";
class App {
  async run() {
    try {
      const input = await userInput();
      const separator = await setSeperator(input);
      const Number = await getResult(separator, input);
      Console.print(`결과 : ${Number}`);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
