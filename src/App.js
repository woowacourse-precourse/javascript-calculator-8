import { calculator } from "./calculator.js";
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      Console.print("덧셈할 문자열을 입력해 주세요.");
      const input = await Console.readLineAsync();
      const result = calculator(input);
      Console.print(`결과 : ${result}`);

    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      const out = msg.startsWith("[ERROR]") ? msg : "[ERROR]";
      Console.print(out);
      throw new Error(out);

    } finally {
      if (typeof Console.close === "function") {
        Console.close();
      }
    }
  }
}

export default App;
