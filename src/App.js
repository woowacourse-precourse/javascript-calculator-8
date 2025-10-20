import { InputManager } from "./InputManager.js";
import { Separator } from "./Separator.js";
import { Validator } from "./Validator.js";
import { OutputManager } from "./OutputManager.js";
import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      const rawInput = await InputManager.getInput();
      const { separator, numStrs } = Separator.parse(rawInput);
      Validator.validateSeparators(separator);
      const escapedSeparators = separator.map((sep) =>
        sep.replace(/[\\^$.|?*+()[\]{}-]/g, "\\$&")
      ); // 정규표현식 내에서 특수문자는 이스케이프되어야 함.
      const regex = new RegExp(`[${escapedSeparators.join("")}]`);
      const numbers = numStrs.split(regex).filter((n) => n.trim() !== "");
      Validator.validateNumbers(numbers);
      Validator.validatePositiveNumbers(numbers);
      const addResult = numbers
        .map((s) => +s.trim())
        .reduce((r, n) => r + n, 0);
      OutputManager.print(addResult);
    } catch (err) {
      OutputManager.errorPrint(err.message);
      throw err;
    }
  }
}

export default App;
