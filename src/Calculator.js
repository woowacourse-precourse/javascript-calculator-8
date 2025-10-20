
class Calculator {
  add(string) {
    if (!string) {
      return 0;
    }

    let delimiter = /[,:]/;
    let numbersString = string;

    if (string.startsWith("//") && string.includes("\\n")) {
      
      const match = string.match(/^\/\/(.)\\n(.*)$/);

      if (match) {
        delimiter = match[1];
        numbersString = match[2];
      }
    }

    const numbers = numbersString.split(delimiter).map(Number);

    const hasInvalidNumber = numbers.some(
      (num) => isNaN(num) || num < 0
    );

    if (hasInvalidNumber) {
      throw new Error("[ERROR] 입력값은 0 이상의 숫자여야 합니다.");
    }

    return numbers.reduce((acc, current) => acc + current, 0);
  }
}

export default Calculator;