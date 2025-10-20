import { Console } from '@woowacourse/mission-utils';

const DEFAULT_DELIMITER = /,|:/;
const CUSTOM_DELIMITER_REGEX = /^\/\/(.)\\n/;
class App {
  async run() {
    const input = await Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n',
    );
    Console.print(`결과: ${input}`);
    Console.print(getDelimiter(input));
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

export default App;
