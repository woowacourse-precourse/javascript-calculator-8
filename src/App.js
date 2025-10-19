import {
  BASIC_SEPARATORS,
  CUSTOM_SEPARATOR_PATTERN,
  ERROR_MESSAGE,
} from './constant';
import IOManager from './IOManager';
import { extractMatchValues } from './utils/string';
import { hasNumber } from './utils/validate';

class App {
  constructor() {
    this.separators = new Set(...BASIC_SEPARATORS);
  }

  async run() {
    const input = await IOManager.input();

    this.handleCustomSeparator(input);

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

    IOManager.output(sum);
  }

  handleCustomSeparator(input) {
    const match = extractMatchValues(input, CUSTOM_SEPARATOR_PATTERN);
    if (!match) return;

    const { separator, matchIndex } = match;

    App.#validateNewSeparator(separator, matchIndex);
    this.addSeparator(separator);
  }

  static #validateNewSeparator(separator, index) {
    // 커스텀 구분자가 문자열 앞에 할당되어있지 않는 경우
    if (index !== 0) throw new Error(ERROR_MESSAGE.INVALID_SEPARATOR_POSITION);
    // 커스텀 구분자가 비어있는 경우
    if (!separator.trim()) throw new Error(ERROR_MESSAGE.EMPTY_SEPARATOR);
    // 커스텀 구분자에 숫자가 포함된 경우
    if (hasNumber(separator)) throw new Error(ERROR_MESSAGE.NUMERIC_SEPARATOR);
  }

  addSeparator(separator) {
    this.separators.add(separator);
  }
}

export default App;
