import { Console } from "@woowacourse/mission-utils";

class Calculator {
  constructor() {
    this.basicSeparators = ",:";
    this.customSeparator = null;
  }
}

class App {
  constructor() {
    this.calculator = new Calculator();
  }
  async run() {
    const userInput = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요. \n"
    );
    Console.print(`입력값: ${userInput}`);
  }
}

export default App;
