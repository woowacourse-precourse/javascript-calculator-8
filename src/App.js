import { readInputString } from "./readInputString.js";
import splitStringByType from "./splitStringByType.js";

class App {
  async run() {
    const inputString = await readInputString();
    const [numbers, chars] = splitStringByType(inputString);
  }
}

export default App;
