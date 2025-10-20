import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const input = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');
      const result = this.add(input);
      Console.print(`결과 : ${result}`);
    } catch (error) {
      const message = error?.message ?? '[ERROR] 알 수 없는 오류가 발생했습니다.';
      Console.print(message);
    }
  }

  add(input) {
    if (input == null) {
      return 0;
    }

    const text = String(input).replace(/\s+/g, '');
    if (text === '') {
      return 0;
    }

    const { separators, numbers } = this.#parse(text);
    this.#validateSeparators(numbers, separators);
    const tokens = this.#split(numbers, separators);
    const validNumbers = this.#validateNumbers(tokens);
    const sum = this.#calculateSum(validNumbers);

    return sum;
  }

  #parse(text) {
    if (text.startsWith('//')) {
      return this.#parseWithCustomSeparator(text);
    }

    return {
      separators: [',', ':'],
      numbers: text,
    };
  }

  #parseWithCustomSeparator(text) {
    const lineBreakIndex = text.indexOf('\n');

    if (lineBreakIndex === -1) {
      throw new Error('[ERROR] 커스텀 구분자 형식이 올바르지 않습니다.');
    }

    const customSeparator = text.substring(2, lineBreakIndex);

    if (customSeparator.length !== 1) {
      throw new Error('[ERROR] 커스텀 구분자는 단일 문자만 가능합니다.');
    }

    if (customSeparator === '.') {
      throw new Error('[ERROR] 소수점은 구분자로 사용할 수 없습니다.');
    }

    const numbers = text.substring(lineBreakIndex + 1);

    if (numbers.includes('\n')) {
      throw new Error('[ERROR] 본문에 개행이 포함되어 있습니다.');
    }

    return {
      separators: [',', ':', customSeparator],
      numbers,
    };
  }

  #split(text, separators) {
    if (text === '') {
      return [];
    }

    const escapedSeparators = separators.map((separator) =>
        separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    const pattern = new RegExp(`[${escapedSeparators.join('')}]`);

    return text.split(pattern).filter((token) => token !== '');
  }

  #validateSeparators(text, separators) {
    this.#checkConsecutiveSeparators(text, separators);
    this.#checkEdgeSeparators(text, separators);
    this.#checkUndeclaredSeparators(text, separators);
  }

  #checkConsecutiveSeparators(text, separators) {
    const separatorPattern = this.#createSeparatorPattern(separators);
    const consecutivePattern = new RegExp(`(${separatorPattern}){2,}`);

    if (consecutivePattern.test(text)) {
      throw new Error('[ERROR] 연속된 구분자를 사용할 수 없습니다.');
    }
  }

  #checkEdgeSeparators(text, separators) {
    const separatorPattern = this.#createSeparatorPattern(separators);
    const edgePattern = new RegExp(`^(${separatorPattern})|(${separatorPattern})$`);

    if (edgePattern.test(text)) {
      throw new Error('[ERROR] 문자열의 시작이나 끝에 구분자가 있습니다.');
    }
  }

  #checkUndeclaredSeparators(text, separators) {
    const allowedChars = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', ...separators];
    const allowedPattern = new RegExp(`^[${this.#escapeForRegex(allowedChars.join(''))}]+$`);

    if (!allowedPattern.test(text)) {
      throw new Error('[ERROR] 선언되지 않은 구분자가 포함되어 있습니다.');
    }
  }

  #createSeparatorPattern(separators) {
    return separators
        .map((separator) => this.#escapeForRegex(separator))
        .join('|');
  }

  #escapeForRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  #validateNumbers(tokens) {
    return tokens.map((token) => this.#validateNumber(token));
  }

  #validateNumber(token) {
    if (this.#hasInvalidFormat(token)) {
      throw new Error('[ERROR] 잘못된 숫자 형식입니다.');
    }

    const number = Number(token);

    if (Number.isNaN(number)) {
      throw new Error('[ERROR] 숫자가 아닌 문자가 포함되어 있습니다.');
    }

    if (number <= 0) {
      throw new Error('[ERROR] 양수만 입력 가능합니다.');
    }

    return number;
  }

  #hasInvalidFormat(token) {
    const validNumberPattern = /^[1-9]\d*(\.\d+)?$|^0\.\d+$/;
    return !validNumberPattern.test(token);
  }

  #calculateSum(numbers) {
    const sum = numbers.reduce((total, number) => total + number, 0);

    if (!Number.isFinite(sum)) {
      throw new Error('[ERROR] 계산 결과가 유효하지 않습니다.');
    }

    return sum;
  }
}

export default App;