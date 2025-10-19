import { Console } from "@woowacourse/mission-utils";
// 다음 라이브러리(객체) 안에서 Console 속성만 가져옴을 의미

class App {
  async run() {
    const expression = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요."
    );

    const numbers = expression.split(/,|:/).map((num) => Number(num));
    // 여기서 정규식 써서 조건 처리만 다시 해보고 3번 커밋 하면 될 듯
    const result = numbers.reduce((acc, cur) => acc + cur, 0);
    Console.print(result);
  }
}

const app = new App();
app.run();

export default App;
