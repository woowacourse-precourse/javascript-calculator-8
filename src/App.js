import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
    const result = this.calculate(input);
    Console.print(`결과 : ${result}`);
  }

  calculate(input) {
    if (input === "") {
      return 0;
    }

    const { delimiter, numberString, isCustom } = this.parseInput(input);
    const numbers = this.splitNumbers(numberString, delimiter, isCustom);
    return numbers.reduce((sum, num) => sum + num, 0);
  }

  parseInput(input) {
    if (input.startsWith("//")) {
      const delimiterEndIndex = input.indexOf("\\n");
      if (delimiterEndIndex === -1) {
        throw new Error("[ERROR] 커스텀 구분자 형식이 올바르지 않습니다.");
      }
      const customDelimiter = input.substring(2, delimiterEndIndex);
      const numberString = input.substring(delimiterEndIndex + 2);
      return { delimiter: customDelimiter, numberString, isCustom: true };
    }

    return { delimiter: ",|:", numberString: input, isCustom: false };
  }

  splitNumbers(numberString, delimiter, isCustom) {
    const regexPattern = isCustom
      ? delimiter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      : delimiter;
    const regex = new RegExp(regexPattern);
    return numberString.split(regex).map((str) => Number(str));
  }
}

export default App;
