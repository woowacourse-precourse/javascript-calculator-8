import {
  BASIC_SEPARATORS,
  CUSTOM_SEPARATOR_PATTERN,
  ERROR_MESSAGE,
} from './constant';
import IOManager from './IOManager';
import { extractMatchValues, removeCustomSeparator } from './utils/string';
import { hasNumber, hasInvalidNumber } from './utils/validate';

class App {
  constructor() {
    this.separators = new Set(...BASIC_SEPARATORS);
  }

  static #validateNewSeparator(separator, index) {
    // 커스텀 구분자가 문자열 앞에 할당되어있지 않는 경우
    if (index !== 0) throw new Error(ERROR_MESSAGE.INVALID_SEPARATOR_POSITION);
    // 커스텀 구분자가 비어있는 경우
    if (!separator.trim()) throw new Error(ERROR_MESSAGE.EMPTY_SEPARATOR);
    // 커스텀 구분자에 숫자가 포함된 경우
    if (hasNumber(separator)) throw new Error(ERROR_MESSAGE.NUMERIC_SEPARATOR);
  }

  static #validateNumbers(numbers) {
    // 음수 또는 NaN 값이 있는 경우
    if (hasInvalidNumber(numbers))
      throw new Error(ERROR_MESSAGE.INVALID_NUMBER);
  }

  async run() {
    const input = await IOManager.input();

    this.handleCustomSeparator(input);

    const numbers = this.createNumbers(input);
    const sum = numbers.reduce((acc, cur) => acc + cur, 0);

    IOManager.output(sum);
  }

  handleCustomSeparator(input) {
    const match = extractMatchValues(input, CUSTOM_SEPARATOR_PATTERN);
    if (!match) return;

    const { separator, matchIndex } = match;

    App.#validateNewSeparator(separator, matchIndex);
    this.separators.add(separator);
  }

  createNumbers(input) {
    const regex = new RegExp(
      `[${[...this.separators].map((char) => `\\${char}`).join('')}]`
    );
    const numbers = removeCustomSeparator(input, CUSTOM_SEPARATOR_PATTERN)
      .split(regex)
      .map(Number);

    App.#validateNumbers(numbers);

    return numbers;
  }
}

export default App;
