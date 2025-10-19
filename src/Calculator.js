import { Console } from "@woowacourse/mission-utils";
export default class Calculator {
  add(input) {
    if (!input) return 0;
    const {delimiters, numbers} = this.parseInput(input);
    Console.print(`delimiters: ${delimiters}, numbers: ${numbers}`);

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
}


