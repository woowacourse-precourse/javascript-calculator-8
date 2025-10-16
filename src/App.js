import { Console } from "@woowacourse/mission-utils";
import userInput from "./userInput.js";
import setSeperator from "./setSeperator.js";
class App {
  async run() {
    try {
      const input = await userInput();
      const separator = await setSeperator(input);
      console.log(separator);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
