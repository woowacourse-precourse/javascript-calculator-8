import addNumbers from "./addNumbers.js";
import displayResult from "./displayResult.js";
import { readInputString } from "./readInputString.js";
import splitStringByType from "./splitStringByType.js";
import validateDelimiters from "./validateDelimiters.js";

class App {
  async run() {
    let result = 0;

    const inputString = await readInputString();
    const [numberTokens, delimiterTokens] = splitStringByType(inputString);
    const isValidCustomDelimiter = validateDelimiters(delimiterTokens);

    if (numberTokens.some((token) => Number(token) < 0)) {
      throw new Error("[ERROR] 입력값을 확인해주세요");
    }

    if (isValidCustomDelimiter) {
      result = addNumbers(numberTokens);
      displayResult(result);
    } else {
      throw new Error("[ERROR] 구분자를 확인해주세요");
    }
  }
}

export default App;
