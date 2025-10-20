import { Console } from "@woowacourse/mission-utils";
// 다음 라이브러리(객체) 안에서 Console 속성만 가져옴을 의미

class App {
  async run() {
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
      console.log(customStr);
      console.log(customArr);
      console.log(customDelimiter);
      console.log(leadingNumbers);
      expression = numbersStr + "," + leadingNumbers;
      console.log(expression);
      // 여기서 expression은 새로 조합
      // 1. //, \n 이 제거 됨
      // 2. 커스텀 구분자가 : 혹은 , 로 대체됨
      // 3. "" 혹은 숫자와 ;로 나눠진 배열이 다시 합쳐져서 문자열로 합쳐져야 함
    }

    const numbers = expression
      .split(/,|:/)
      .map((num) => (num.trim() === "" ? 0 : Number(num)));
    const result = numbers.reduce((acc, cur) => acc + cur, 0);
    Console.print(result);
  }
}

const app = new App();
app.run();

export default App;
