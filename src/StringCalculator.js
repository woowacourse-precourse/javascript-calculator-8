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
}

export default StringCalculator;
