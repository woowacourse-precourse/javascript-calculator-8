import { Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    try {
      const input = await userInput();
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
