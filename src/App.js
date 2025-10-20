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

  validateInput(input) {
    if (input === "") {
      return "";
    }

    const separator = this.customSeparator
      ? this.customSeparator
      : this.basicSeparators;
    const allowedRegex = new RegExp(`^[0-9${separator}]+$`);

    if (!allowedRegex.test(input)) {
      throw new Error("잘못된 입력 형식입니다. - 구분자 외 다른 문자가 존재");
    }
    return input;
  }

  splitBySeparators(input) {
    if (input === "") {
      return [];
    }

    const splitRegex = new RegExp(`[${this.basicSeparators}]`);
    return this.customSeparator
      ? input.split(this.customSeparator)
      : input.split(splitRegex);
  }

  splitBySeparators(input) {
    if (input === "") {
      return [];
    }

    const splitRegex = new RegExp(`[${this.basicSeparators}]`);
    return this.customSeparator
      ? input.split(this.customSeparator)
      : input.split(splitRegex);
  }

  validateArray(arr) {
    if (arr.length === 0) {
      return;
    }

    if (arr.some((element) => element === "")) {
      throw new Error("잘못된 입력 형식입니다. - 구분자 사이에 숫자가 없음");
    }

    const intRegex = /^\d+$/;
    for (const element of arr) {
      if (!intRegex.test(element)) {
        throw new Error("잘못된 입력 형식입니다. - 숫자 이외의 문자가 포함됨");
      }
    }
  }

  sum(numberArr) {
    return numberArr.reduce((acc, num) => Number(acc) + Number(num), 0);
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

      const validatedInput = this.calculator.validateHeader(userInput);
      const result = this.calculator.validateInput(validatedInput);
      const splitedStrArray = this.calculator.splitBySeparators(result);
      this.calculator.validateArray(splitedStrArray);
      const numberArray = splitedStrArray.map(Number);
      const sum = this.calculator.sum(numberArray);
      Console.print(`결과 : ${sum}`);
    } catch (err) {
      const errorMessage = `[ERROR] ${err.message}`;
      throw new Error(errorMessage);
    }
  }
}

export default App;
