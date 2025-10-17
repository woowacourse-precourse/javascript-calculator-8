import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const inputString = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');
    const inputArr = inputString.split(/[,:]/);

    Console.print(`분리된 문자열: ${inputArr}`);

    // 합 구하기
    const sum = inputArr.reduce((acc, num) => parseInt(acc) + parseInt(num));
    Console.print(sum);
  }
}

export default App;
