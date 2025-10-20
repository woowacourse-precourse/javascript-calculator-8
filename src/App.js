import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  calculate(input) {
    const { delimiters, numbersText } = this.parse(input);

    const stringNumbers = numbersText.split(delimiters);

    return this.sum(stringNumbers);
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
  sum(stringNumbers) {
    return stringNumbers.reduce((total, strNum) => {
      const num = Number(strNum);
      return total + (Number.isNaN(num) ? 0 : num);
    }, 0);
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
