import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const input = await Console.readLineAsync(
        '덧셈할 문자열을 입력해 주세요.\n',
      );

      if (input === null || input === undefined || input === '') {
        Console.print('결과 : 0');
        return;
      }

      Console.print('결과 : 0');
    } catch (err) {
      const msg = err?.message ?? '[ERROR] 알 수 없는 오류가 발생했습니다.';
      const output = msg.startsWith('[ERROR]') ? msg : `[ERROR] ${msg}`;
      Console.print(output);
    }
  }
}

export default App;
