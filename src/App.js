import { Console } from '@woowacourse/mission-utils';

const DEFAULT_DELIMITER = /,|:/;
const CUSTOM_DELIMITER_REGEX = /^\/\/(.)\\n/;
const ERROR_MESSAGES = {
  INVALID_FORMAT: '구분자외에 숫자가 아닌 문자는 입력할 수 없습니다.',
  NEGATIVE_OR_ZERO: '0 또는 음수는 입력할 수 없습니다.',
  CONTAINS_WHITESPACE: '공백은 입력할 수 없습니다.',
};

class App {
  async run() {
    try {
      const input = await Console.readLineAsync(
        '덧셈할 문자열을 입력해 주세요.\n',
      );
      const delimiter = getDelimiter(input);
      const numbers = extractNumbers(input, delimiter);
      const result = sumNumbers(numbers);
      Console.print(`결과 : ${result}`);
    } catch (error) {
      throw error;
    }
  }
}

/** 구분자 추출 함수 */
const getDelimiter = (input) => {
  const match = input.match(CUSTOM_DELIMITER_REGEX);
  if (match) {
    return match[1];
  }
  return DEFAULT_DELIMITER;
};

/** 숫자 추출 함수 */
const extractNumbers = (input, delimiter) => {
  const numbers = input.replace(CUSTOM_DELIMITER_REGEX, '');

  if (!numbers.trim()) {
    return [];
  }

  const extractedNumbers = numbers.split(delimiter).map((num) => {
    if (num.includes(' ')) {
      throwError(ERROR_MESSAGES.CONTAINS_WHITESPACE);
    }
    return Number(num);
  });

  if (extractedNumbers.some(isNaN)) {
    throwError(ERROR_MESSAGES.INVALID_FORMAT);
  }

  if (extractedNumbers.some((num) => num <= 0)) {
    throwError(ERROR_MESSAGES.NEGATIVE_OR_ZERO);
  }

  return extractedNumbers;
};

/** 숫자 합산 함수 */
const sumNumbers = (numbers) => {
  let sum = 0;
  numbers.forEach((num) => {
    sum += num;
  });
  return sum;
};

/** 에러 발생 함수 */
const throwError = (message) => {
  throw new Error(`[ERROR] ${message}`);
};

export default App;
