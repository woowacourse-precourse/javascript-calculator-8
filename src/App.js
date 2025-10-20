import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    Console.print("덧셈할 문자열을 입력해 주세요.");
    const input = await Console.readLineAsync("");
    const result = this.calculateSum(input);
    Console.print(`결과 : ${result}`);
  }

  calculateSum(input) {
    if (!input || input.trim() === "") {
      return 0;
    }

    let delimiter = /[,:]/;
    let numberString = input;

    if (input.startsWith("//")) {
      const delimiterEndIndex = input.indexOf("\\n");
      if (delimiterEndIndex === -1) {
        throw new Error("[ERROR] 커스텀 구분자를 올바르게 입력하세요.");
      }

      const customDelimiter = input.substring(2, delimiterEndIndex);
      delimiter = new RegExp(`[${customDelimiter}]`);
      numberString = input.substring(delimiterEndIndex + 2);
    }

    const numbers = numberString.split(delimiter).map((str) => {
      const num = Number(str);
      if (num < 0) {
        throw new Error("[ERROR] 음수는 사용할 수 없습니다.");
      }
      if (isNaN(num)) {
        throw new Error(
          "[ERROR] 숫자가 아닌 값이 포함되어 있거나 커스텀 구분자 외에 잘못된 문자가 포함되어 있습니다."
        );
      }
      return num;
    });

    return numbers.reduce((sum, cur) => sum + cur, 0);
  }
}

export default App;
