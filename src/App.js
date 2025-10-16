import { Console } from "@woowacourse/mission-utils";
import isValid from "./isValid.js";

class App {
  async run() {
    const input = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );

    const { isValid: ok, delimiter, value } = isValid(input);
    if (!ok) throw new Error("[ERROR] 잘못된 입력입니다.");

    if (value === "") {
      Console.print("결과 : 0");
      return;
    }

    const pattern = new RegExp(`[${delimiter.join("")}]`); // delimiter를 문자열로 만들고 정규식화 시킴
    const tokens = value.split(pattern).filter((t) => t.trim() !== "");

    const numbers = tokens.map((num) => {
      const n = Number(num);
      if (isNaN(n))
        throw new Error("[ERROR] 숫자가 아닌 값이 포함되어 있습니다.");
      if (n < 0) throw new Error("[ERROR] 음수는 허용되지 않습니다.");
      return n;
    });

    const total = numbers.reduce((acc, curr) => acc + curr, 0);
    Console.print(`결과 : ${total}`);
  }
}

export default App;
