import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  constructor() {
    this.separators = new Set([',', ':']);
  }

  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n'
    );

    if (!input.trim().length) {
      MissionUtils.Console.print(`결과 : 0`);
      return;
    }

    // 처음 등장하는 //[구분자]\\n 만 커스텀 구분자로 인식
    const customSeparatorPattern = /^\/\/(.+?)\\n/;
    const match = input.match(customSeparatorPattern);

    if (match) this.separators.add(match[1]);

    const cleanedInput = input.replace(customSeparatorPattern, '');

    const regex = new RegExp(
      `[${[...this.separators].map((char) => `\\${char}`).join('')}]`
    );

    const splitInput = cleanedInput.split(regex).map(Number);
    if (splitInput.some((v) => v < 0 || Number.isNaN(v))) {
      throw new Error('[ERROR]');
    }

    const sum = splitInput.reduce((acc, cur) => acc + cur, 0);

    MissionUtils.Console.print(`결과 : ${sum}`);
  }
}

export default App;
