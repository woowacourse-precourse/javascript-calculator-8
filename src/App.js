import { Console } from "@woowacourse/mission-utils";

import parseInput from "./inputParser.js";
import IsInputValidate from "./validate.js";
import { calculateSumOfNumbers } from "./calculator.js";

class App {
  async run() {
    const inputs = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );

    const numbers = parseInput(inputs);
    IsInputValidate(numbers);

    const sum = calculateSumOfNumbers(numbers);
    Console.print(`결과 : ${sum}`);

    return;
  }
}

export default App;
