import { Console } from '@woowacourse/mission-utils';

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
      let parts = str.match(/^\/\/(.+)\\n(.*)/);

      if (parts) {
        delimiters = new RegExp(
          parts[1].replace(/[.*+^?$(){}|[\]\\]/g, '\\$&'),
        );
        numberField = parts[2];

        this.isDelimiterValid(delimiters);
      }
    }

    return { delimiters, numberField };
  }

  // 5. 숫자 추출 기능
  splitNumbers(delimiters, numberField) {
    const numbers = numberField.split(delimiters);
    return numbers;
  }

  // 6. 에외 처리 기능
  isNumbersValid(numbers) {
    numbers.map((number) => {
      if (number.trim() === '') throw new Error('입력 형태가 잘못되었습니다.');
      const num = Number(number);
      if (isNaN(number))
        throw new Error('구분자 사이에 문자가 존재할 수 없습니다.');
      if (num < 0) throw new Error('구분자 사이에 음수가 존재할 수 없습니다.');
    });
  }
  isDelimiterValid(delimiters) {
    if (/\d/.test(delimiters)) {
      throw new Error('숫자를 커스텀 구분자로 사용할 수 없습니다.');
    }
    if (/\s/.test(delimiters)) {
      throw new Error('공백을 커스텀 구분자로 사용할 수 없습니다.');
    }
    const defaultDelimiters = /,|:/;
    if (delimiters.test(defaultDelimiters))
      throw new Error('기본 구분자를 커스텀 구분자로 사용할 수 없습니다.');
  }
}

export default StringCalculator;
