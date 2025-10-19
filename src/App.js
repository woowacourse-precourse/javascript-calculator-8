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
    return 0;
  }
}

export default App;
