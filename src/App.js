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

    const numbers = this.splitNumbers(input);
    return numbers.reduce((sum, num) => sum + num, 0);
  }

  splitNumbers(input) {
    const regex = new RegExp(",|:");
    return input.split(regex).map((str) => Number(str));
  }
}

export default App;
