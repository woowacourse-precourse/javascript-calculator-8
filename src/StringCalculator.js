import { Console } from '@woowacourse/mission-utils';
import { ERROR_MESSAGES } from './constants/errorMessages.js';

class StringCalculator {
  // 1. 입력 기능
  async inputString() {
    const input = await Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n',
    );
    return input;
  }

  // 2. 출력 기능
  printString(sum) {
    Console.print(`결과 : ${sum}`);
  }

  // 3. 계산 기능
  calculate(numbers) {
    const sum = numbers.reduce((acc, value) => {
      const number = Number(value);
      return acc + number;
    }, 0);
    return sum;
  }

  // 4. 숫자 영역 및 구분자 추출 기능
  parseInput(str) {
    let delimiters = /,|:/;
    let numberField = str;

    if (str.startsWith('//')) {
      let parts = str.match(/^\/\/(.*)\\n(.*)/);

      if (parts) {
        delimiters = new RegExp(
          parts[1].replace(/[.*+^?$(){}|[\]\\]/g, '\\$&'),
        );
        numberField = parts[2];

        this.validateCustomDelimiter(delimiters, numberField, parts[1]);
        return { delimiters, numberField };
      }
    }

    this.validateDefaultInput(str);
    return { delimiters, numberField };
  }

  // 5. 숫자 추출 기능
  splitNumbers(delimiters, numberField) {
    const numbers = numberField.split(delimiters);
    return numbers;
  }

  // 6. 에외 처리 기능
  validateNumbers(numberString) {
    numberString.map((number) => {
      if (number.trim() === '' || number.includes(' ') || isNaN(number))
        throw new Error(ERROR_MESSAGES.CHAR_AND_SPACE_NOT_ALLOWED_IN_NUMBER);
      const num = Number(number);
      if (num < 0) throw new Error(ERROR_MESSAGES.NEGATIVE_NUMBER_NOT_ALLOWED);
    });
  }
  validateCustomDelimiter(delimiters, numberField, delimiterString) {
    const defaultDelimiters = /,|:/;
    if (
      /\d/.test(delimiters) ||
      /\s/.test(delimiters) ||
      delimiters.test(defaultDelimiters)
    ) {
      throw new Error(ERROR_MESSAGES.INVALID_CUSTOM_DELIMITER);
    }
    if (/[^0-9]/.test(numberField) && !numberField.includes(delimiterString))
      throw new Error(ERROR_MESSAGES.CUSTOM_DELIMITER_NOT_USED);
  }
  validateDefaultInput(str) {
    if (/[^0-9,:]/.test(str)) {
      throw new Error(ERROR_MESSAGES.INVALID_INPUT);
    }
  }
}

export default StringCalculator;
