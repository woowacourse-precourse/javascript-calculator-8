import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n'
    );

    if (!input.trim().length) MissionUtils.Console.print(`결과 : 0`);
  }
}

export default App;
