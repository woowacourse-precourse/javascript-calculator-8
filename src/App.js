import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  async run() {
    const input =
      await MissionUtils.Console.readLineAsync(
        '덧셈할 문자열을 입력해주세요.\n',
      );

    const result = !input ? 0 : this.calculate(input);

    MissionUtils.Console.print(`결과 : ${result}`);
  }

  calculate(input) {
    const defaultDelimiters = /,|:/;
    const stringNumbers = input.split(defaultDelimiters);
    const parsedNumbers = stringNumbers.map(Number);

    return parsedNumbers.reduce((sum, n) => sum + n, 0);
  }
}

export default App;
