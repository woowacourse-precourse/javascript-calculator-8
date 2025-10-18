import { readInputString } from "./readInputString.js";

class App {
  async run() {
    const inputString = await readInputString();
  }
}

export default App;
