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
    const customSeparatorPattern = /\/\/(.*?)\\n/;
    const match = input.match(customSeparatorPattern);

    if (match) {
      const separator = match[1];

      if (match.index !== 0) {
        throw new Error('[ERROR] 올바르지 않은 형식입니다.');
      }

      // 커스텀 구분자가 비어있는 경우
      if (!separator.trim()) {
        throw new Error('[ERROR] 커스텀 구분자는 비어있을 수 없습니다.');
      }

      // 커스텀 구분자에 숫자가 포함된 경우
      const hasNumber = separator
        .split('')
        .some((v) => !Number.isNaN(Number(v)));
      if (hasNumber) {
        throw new Error('[ERROR] 커스텀 구분자에 숫자가 포함될 수 없습니다.');
      }

      this.separators.add(separator);
    }

    const cleanedInput = input.replace(customSeparatorPattern, '');

    const regex = new RegExp(
      `[${[...this.separators].map((char) => `\\${char}`).join('')}]`
    );

    const splitInput = cleanedInput.split(regex).map(Number);

    // 음수 또는 NaN 값이 있는 경우
    if (splitInput.some((v) => v < 0 || Number.isNaN(v))) {
      throw new Error('[ERROR] 문자열은 양수만 입력 가능합니다.');
    }

    const sum = splitInput.reduce((acc, cur) => acc + cur, 0);

    MissionUtils.Console.print(`결과 : ${sum}`);
  }
}

export default App;
