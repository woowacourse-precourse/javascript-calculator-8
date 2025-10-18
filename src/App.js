import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  constructor() {
    this.separator = new Set([',', ':']);
  }

  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n'
    );

    if (!input.trim().length) {
      MissionUtils.Console.print(`결과 : 0`);
      return;
    }

    const regex = new RegExp(
      `[${[...this.separator].map((char) => `\\${char}`).join('')}]`
    );
    const splitInput = input.split(regex).map(Number);
    const sum = splitInput.reduce((acc, cur) => acc + cur, 0);

    MissionUtils.Console.print(`결과 : ${sum}`);
  }
}

export default App;
