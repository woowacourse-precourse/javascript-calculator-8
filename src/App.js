import { Console } from "@woowacourse/mission-utils";
// 다음 라이브러리(객체) 안에서 Console 속성만 가져옴을 의미

class App {
  async run() {
    try {
      let expression = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요."
      );

      if (expression.startsWith("//")) {
        //expression = //3;\n1:2:3
        const [delimiter, numbersStr] = expression.split("\\n"); // [//3;, 1:2:3]
        const customStr = delimiter.slice(2); // 3;
        const customArr = customStr.split(""); // [3, ;]
        const customDelimiter = customArr.pop(); // ;
        const leadingNumbers = Number(customArr.join("")); // "3"
        expression = numbersStr + "," + leadingNumbers;
      }

      const numbers = expression.split(/,|:/).map((num) => {
        const a = num.trim() === "" ? 0 : Number(num);
        if (isNaN(a)) {
          throw new Error("잘못된 값을 입력하셨습니다.");
        }
        return a;
      });

      const result = numbers.reduce((acc, cur) => acc + cur, 0);
      Console.print(result);
    } catch (error) {
      Console.print("[Error]" + error.message);
      process.exit(1);
    }
  }
}

const app = new App();
app.run();

export default App;
