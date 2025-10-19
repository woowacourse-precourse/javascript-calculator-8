import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      let result = 0;
      let numberArr = [];
      const input = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n"
      );
      // 쉼표와 콜론을 구분해서 문자열을 숫자로 변환 후 배열에 저장
      numberArr = input.split(/[,:]/).map(Number);

      numberArr.forEach((number) => {
        result += number;
      });
      Console.print(`결과 : ${result}`);

      // const number = input.split(/[\n,;]/).map(Number);
      // numbers.push(...number);
      // if (numbers.some(number => number < 0)) {
      //   throw new Error("[ERROR] 음수는 입력할 수 없습니다.");
      // }
      // const result = numbers.reduce((acc, curr) => acc + curr, 0);
      //Console.print(`결과 : ${result}`);
    } catch (error) {
      Console.print(error.message);
    }
  }
}

export default App;
