import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  validateNumbers(numbers) {
    const hasNegative = numbers.some((num) => num < 0);
    if (hasNegative) {
      throw new Error('[ERROR] 음수는 입력할 수 없습니다.');
    }

    const hasNaN = numbers.some(Number.isNaN);
    if (hasNaN) {
      throw new Error('[ERROR] 유효하지 않은 값이 포함되어 있습니다.');
    }
  }

  calculate(input) {
    const { delimiters, numbersText } = this.parse(input);
    const numbers = numbersText.split(delimiters).map(Number);

    this.validateNumbers(numbers);

    return this.sum(numbers);
  }

  /**
   * 구분자와 숫자 문자열 리턴
   */
  parse(input) {
    const DEFAULT_DELIMITERS = /,|:/;
    let numbersText = input;

    if (!input.startsWith('//')) {
      return { delimiters: DEFAULT_DELIMITERS, numbersText };
    }

    const normalizedInput = input.replace(/\\n/g, '\n');
    const delimiterEndIndex = normalizedInput.indexOf('\n');

    const customDelimiter = normalizedInput.substring(2, delimiterEndIndex);

    if (!customDelimiter) {
      throw new Error('[ERROR] 커스텀 구분자는 비어있을 수 없습니다.');
    }

    if (!Number.isNaN(Number(customDelimiter))) {
      throw new Error('[ERROR] 커스텀 구분자는 숫자일 수 없습니다.');
    }

    const escapedDelimiter = customDelimiter.replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&',
    );

    numbersText = normalizedInput.substring(delimiterEndIndex + 1);

    const delimiters = new RegExp(
      `${DEFAULT_DELIMITERS.source}|${escapedDelimiter}`,
    );

    return { delimiters, numbersText };
  }

  /**
   * 문자열 숫자 배열의 합 계산
   */
  sum(numbers) {
    return numbers.reduce((total, num) => total + num, 0);
  }

  async run() {
    const input =
      await MissionUtils.Console.readLineAsync(
        '덧셈할 문자열을 입력해주세요.\n',
      );

    const result = !input ? 0 : this.calculate(input);
    MissionUtils.Console.print(`결과 : ${result}`);
  }
}

export default App;
