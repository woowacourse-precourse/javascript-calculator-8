import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    const input = await Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n',
    );

    const result = this.calculate(input);
    Console.print(`결과 : ${result}`);
  }

  // eslint-disable-next-line class-methods-use-this
  calculate(input) {
    // 문자열이면 0 반환
    if (input.trim() === '') {
      return 0;
    }

    return Number(input);
  }
}

export default App;
