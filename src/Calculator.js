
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

    return numbers.reduce((acc, current) => acc + current, 0);
  }
}

export default Calculator;