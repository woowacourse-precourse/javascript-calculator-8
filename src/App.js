import { Console } from "@woowacourse/mission-utils";
// 다음 라이브러리(객체) 안에서 Console 속성만 가져옴을 의미

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

class App {
  async run() {
    try {
      let expression = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요."
      );

      let delimiters = [",", ":"];
      let numbersStr = expression;

      if (expression.startsWith("//")) {
        const delimiterParts = expression.split("\\n");
        if (delimiterParts.length !== 2) {
          throw new Error("올바른 포맷이 아닙니다.");
        }
        const [delimiter, rest] = delimiterParts;
        const customDelimiter = delimiter.slice(2);
        delimiters.push(customDelimiter);
        numbersStr = rest;
      }

      const splitRegex = new RegExp(
        delimiters.map((d) => escapeRegExp(d)).join("|")
      );

      const numbers = numbersStr.split(splitRegex).map((num) => {
        const a = num.trim() === "" ? 0 : Number(num);
        if (isNaN(a)) {
          throw new Error("잘못된 값을 입력하셨습니다.");
        }
        return a;
      });

      const result = numbers.reduce((acc, cur) => acc + cur, 0);
      Console.print(`결과 : ${result}`);
    } catch (error) {
      Console.print("[Error]" + error.message);
      throw error;
    }
  }
}

const app = new App();
app.run();

export default App;
