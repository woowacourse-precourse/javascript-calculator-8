import addNumbers from "./addNumbers.js";
import { readInputString } from "./readInputString.js";
import splitStringByType from "./splitStringByType.js";
import validateCustomDelimiter from "./validateCustomDelimiter.js";

class App {
  async run() {
    let result = 0;

    const inputString = await readInputString();
    const [numbers, chars] = splitStringByType(inputString);
    const isValidCustomDelimiter = validateCustomDelimiter(chars);

    if (isValidCustomDelimiter) result = addNumbers(numbers);
  }
}

export default App;
