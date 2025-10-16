import { Console } from "@woowacourse/mission-utils";
import isValid from "./isValid.js";

class App {
  constructor() {
    this.input = null;
    this.delimiter = null;
    this.value = null;
    this.total = 0;
  }

  // 입력받는 함수
  async getInput() {
    this.input = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
  }

  // 입력값을 검증하고, 구분자와 문자열을 나눔
  parseInput() {
    const { value, delimiter } = isValid(this.input);
    this.value = value;
    this.delimiter = delimiter;
  }

  // 구분자를 기준으로 계산하는 함수
  calculate() {
    const pattern = new RegExp(`[${this.delimiter.join("")}]`); // delimiter를 문자열로 만들고 정규식화 시킴
    const tokens = this.value.split(pattern).filter((t) => t.trim() !== "");

    const numbers = tokens.map((num) => {
      const n = Number(num);
      if (n < 0) throw new Error("[ERROR] 음수는 허용되지 않습니다.");
      return n;
    });

    this.total = numbers.reduce((acc, curr) => acc + curr, 0);
  }

  // 결과 출력 함수
  printResult() {
    Console.print(`결과 : ${this.total}`);
  }

  async run() {
    await this.getInput();
    if (this.input === "") {
      Console.print("결과 : 0");
      return;
    }

    this.parseInput();
    this.calculate();
    this.printResult();
  }
}

export default App;
