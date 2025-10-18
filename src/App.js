import { MissionUtils } from '@woowacourse/mission-utils';
import {
  BASIC_SEPARATORS,
  CUSTOM_SEPARATOR_PATTERN,
  ERROR_MESSAGE,
  INPUT_MESSAGE,
  OUTPUT_MESSAGE,
} from './constant';

class App {
  constructor() {
    this.separators = new Set(...BASIC_SEPARATORS);
  }

  async run() {
    const input = await MissionUtils.Console.readLineAsync(INPUT_MESSAGE);

    if (!input.trim().length) {
      MissionUtils.Console.print(`${OUTPUT_MESSAGE} 0`);
      return;
    }

    const match = input.match(CUSTOM_SEPARATOR_PATTERN);

    if (match) {
      const separator = match[1];
      // 커스텀 구분자가 문자열 앞에 할당되어있지 않는 경우
      if (match.index !== 0) {
        throw new Error(ERROR_MESSAGE.INVALID_SEPARATOR_POSITION);
      }

      // 커스텀 구분자가 비어있는 경우
      if (!separator.trim()) {
        throw new Error(ERROR_MESSAGE.EMPTY_SEPARATOR);
      }

      // 커스텀 구분자에 숫자가 포함된 경우
      const hasNumber = separator
        .split('')
        .some((v) => !Number.isNaN(Number(v)));
      if (hasNumber) {
        throw new Error(ERROR_MESSAGE.NUMERIC_SEPARATOR);
      }

      this.separators.add(separator);
    }

    const cleanedInput = input.replace(CUSTOM_SEPARATOR_PATTERN, '');

    const regex = new RegExp(
      `[${[...this.separators].map((char) => `\\${char}`).join('')}]`
    );

    const splitInput = cleanedInput.split(regex).map(Number);

    // 음수 또는 NaN 값이 있는 경우
    if (splitInput.some((v) => v < 0 || Number.isNaN(v))) {
      throw new Error(ERROR_MESSAGE.INVALID_NUMBER);
    }

    const sum = splitInput.reduce((acc, cur) => acc + cur, 0);

    MissionUtils.Console.print(`${OUTPUT_MESSAGE} ${sum}`);
  }
}

export default App;
