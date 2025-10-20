import { Console } from "@woowacourse/mission-utils";

class Calculator {
  constructor() {
    this.basicSeparators = ",:";
    this.customSeparator = null;
  }

  validateHeader(userInput) {
    if (userInput == null || userInput === "") {
      return "";
    }

    const headerRegex = new RegExp(/^\/\/(.)\\n/);
    const header = userInput.match(headerRegex);
    if (header) {
      if (/[0-9]/.test(header[1])) {
        throw new Error(
          "잘못된 커스텀 구분자 형식입니다. - 커스텀 구분자는 숫자가 될 수 없습니다."
        );
      }
      this.customSeparator = header[1];
      const headerlessInput = userInput.substring(5);
      return headerlessInput;
    }

    if (userInput.startsWith("//")) {
      throw new Error(
        "잘못된 커스텀 구분자 형식입니다. - 커스텀 구분자 입력 형식은 '//<구분자>\\n'입니다."
      );
    }
    return userInput;
  }
}

class App {
  constructor() {
    this.calculator = new Calculator();
  }
  async run() {
    try {
      const userInput = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요. \n"
      );

      const result = this.calculator.validateHeader(userInput);
      Console.print(`검증 결과: ${result}`);
    } catch (err) {
      const errorMessage = `[ERROR] ${err.message}`;
      throw new Error(errorMessage);
    }
  }
}

export default App;
