import { Console } from '@woowacourse/mission-utils';

const DEFAULT_DELIMITER = /,|:/;
const CUSTOM_DELIMITER_REGEX = /^\/\/(.)\\n/;
class App {
  async run() {
    const input = await Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n',
    );
    const delimiter = getDelimiter(input);
    const numbers = extractNumbers(input, delimiter);
    console.log(numbers);
    const result = sumNumbers(numbers);
    Console.print(`결과 : ${result}`);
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
  console.log(numbers);
  return numbers.split(delimiter).map(Number);
};

/** 숫자 합산 함수 */
const sumNumbers = (numbers) => {
  let sum = 0;
  numbers.forEach((num) => {
    sum += num;
  });
  return sum;
};

export default App;
