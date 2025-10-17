import { MissionUtils } from '@woowacourse/mission-utils';

class Input {
  async read() {
    const input = await MissionUtils.Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

    return this.#parse(input);
  }

  #parse(input) {
    if (this.#isEmptyInput(input)) {
      return [0];
    }

    const customDelimiter = this.#extractCustomDelimiter(input);
    const str = this.#removeCustomDelimiterPart(input, customDelimiter);
    const delimiter = this.#findFirstDelimiter(str, customDelimiter);
    const numbers = delimiter ? str.split(delimiter).map(Number) : [str].map(Number);

    if (this.#isOnlyDelimiterInput(customDelimiter, str)) {
      return [0];
    }

    this.#validateNumbers(numbers, customDelimiter, str);

    return numbers;
  }

  #validateNumbers(numbers, customDelimiter, str) {
    if (this.#hasInvalidNumber(numbers)) {
      throw new Error('[ERROR] 잘못된 입력값 입니다.');
    }

    if (this.#isNegativeNumber(numbers)) {
      throw new Error('[ERROR] 잘못된 입력값 입니다.');
    }
  }

  #findFirstDelimiter(str, customDelimiter) {
    const delimiters = [':', ','];

    if (customDelimiter) {
      delimiters.push(customDelimiter);
    }

    return delimiters.find((d) => str.includes(d));
  }

  #removeCustomDelimiterPart(input, customDelimiter) {
    if (!customDelimiter) {
      return input;
    }

    const match = input.match(/(^\/\/(.+?)(?:\\n|\n))/);
    const str = input.replace(match[0], '');
    return str.replace(/^(?:[\s]|n)+/, '');
  }

  #extractCustomDelimiter(input) {
    const match = input.match(/(^\/\/(.+?)(?:\\n|\n))/);

    if (input.startsWith('//') && !match) {
      throw new Error('[ERROR] 잘못된 형식의 구분자 입니다.');
    }

    const customDelimiter = match?.[2];

    if (customDelimiter && /^\d+$/.test(customDelimiter)) {
      throw new Error('[ERROR] 잘못된 구분자 입니다.');
    }

    return customDelimiter;
  }

  #isEmptyInput(input) {
    return input.trim() === '';
  }

  #isNegativeNumber(numbers) {
    return numbers.some((num) => num < 0);
  }

  #hasInvalidNumber(numbers) {
    return numbers.some((num) => isNaN(num));
  }

  #isOnlyDelimiterInput(customDelimiter, str) {
    return customDelimiter && str.split(customDelimiter).every((s) => s.trim() === '');
  }
}

export default Input;
