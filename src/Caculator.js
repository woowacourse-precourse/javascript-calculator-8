
export default class Caculator {
  parse(input) {
    if (!input) return 0;
    const {delimiters, numbers} = this.parseInput(input);
    const splitNumbers = this.splitNumbers(numbers, delimiters);
    Console.print(`splitNumbers: ${splitNumbers}`);
    const sum = this.calculateSum(splitNumbers);
    return sum;
  }

  
  parseInput(input) {
    if (input.startsWith("//")) {
        const replacedInput = input.replace(/\\n/g, '\n');
        const endIndex = replacedInput.indexOf("\n");
        if (endIndex === -1) {
            throw new Error("[ERROR] 잘못된 커스텀 구분자 형식입니다. '//' 다음에 커스텀 구분자를 입력 후 '\n'을 입력해주세요.");
        }
        const customDelimiter = replacedInput.slice(2, endIndex);
        const numbers = replacedInput.slice(endIndex + 1);
        return {
            delimiters: [',',':',customDelimiter],
            numbers: numbers
        };
    }
    return {
        delimiters: [',',':'],
        numbers: input
    };
  }
  splitNumbers(numbers, delimiters) {
    const escapedDelimiters = delimiters.map(d => d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const delimiterRegex = new RegExp(`[${escapedDelimiters}]`);
    const splitNumbers = numbers.split(delimiterRegex);
    return splitNumbers
    .filter(number => number !== '')
    .map(number => {
      const trimmed = number.trim();
      const num = parseInt(trimmed, 10);
      
      if (isNaN(num)) {
        throw new Error("[ERROR] 숫자만 입력해주세요");
      }
      if (num < 0) {
        throw new Error("[ERROR] 양수만 입력 가능합니다");
      }
      
      return num;
    });

  }
  calculateSum(numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
  }
}

