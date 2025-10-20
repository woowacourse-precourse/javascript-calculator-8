class Calculator {
  static calculate(input) {
    if (input === "") {
      return 0;
    }

    const { delimiter, numbers } = this.parseInput(input);
    this.validateNumbers(numbers);

    return this.sum(numbers, delimiter);
  }

  static parseInput(input) {
    let delimiter = "[,:]";
    let numberString = input;

    if (input.startsWith("//")) {
      const endOfDelimiter = input.indexOf("\n");
      if (endOfDelimiter === -1) {
        throw new Error("[ERROR] 올바르지 않은 형식입니다.");
      }

      delimiter = input.substring(2, endOfDelimiter);
      numberString = input.substring(endOfDelimiter + 1);
    }

    const numbers = numberString
      .split(new RegExp(`[${this.escapeRegex(delimiter)}]`))
      .filter((num) => num !== "")
      .map((num) => parseInt(num, 10));

    return { delimiter, numbers };
  }

  static validateNumbers(numbers) {
    for (const num of numbers) {
      if (isNaN(num)) {
        throw new Error("[ERROR] 숫자가 아닌 값이 포함되어 있습니다.");
      }
      if (num < 0) {
        throw new Error("[ERROR] 음수는 허용되지 않습니다.");
      }
    }
  }

  static sum(numbers, delimiter) {
    return numbers.reduce((acc, num) => acc + num, 0);
  }

  static escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}

export default Calculator;
