import { readInputString } from "./readInputString.js";
import splitStringByType from "./splitStringByType.js";
import validateCustomDelimiter from "./validateCustomDelimiter.js";

class App {
  async run() {
    const inputString = await readInputString();
    const [numbers, chars] = splitStringByType(inputString);
    const isValidCustomDelimiter = validateCustomDelimiter(chars);
  }
}

export default App;
