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
      }
    }

    return { delimiters, numberField };
  }

  // 5. 숫자 추출 기능
  splitNumbers(delimiters, numberField) {
    const numbers = numberField.split(delimiters);
    return numbers;
  }
}

export default StringCalculator;
