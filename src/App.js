import { readInput, printResult, printError } from "./io/InputHandler.js";

class App {
  async run() {
    const input = await readInput();
    const sum = calculateSum(input);
  }
}

export default App;
