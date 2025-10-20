import { readInput, printResult, printError } from "./io/InputHandler.js";
import { calculateSum } from "./calculator/Calculator.js";

class App {
  async run() {
    try {
      const input = await readInput();
      const sum = calculateSum(input);
      printResult(sum);
    } catch (err) {
      const message = `[ERROR] ${(
        err?.message ?? "알 수 없는 오류가 발생했습니다."
      ).replace(/^\[ERROR\]\s*/, "")}`;
      printError(message);
      throw new Error(message);
    }
  }
}

export default App;
