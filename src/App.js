import { readInput, printResult, printError } from "./io/InputHandler.js";

class App {
  async run() {
    try {
      const input = await readInput();
      const sum = calculateSum(input);
      printResult(sum);
    } catch (err) {
      printError(err);
    }
  }
}

export default App;
