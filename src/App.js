import {Console} from '@woowacourse/mission-utils';

class App {
  async run() {
    const input = await Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n',
    );
    Console.print(`결과 : ${input}`);
    try {
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (!msg.startsWith('[ERROR]')) {
        Console.print(`[ERROR] ${msg}`);
      } else {
        Console.print(msg);
      }
    }
  }
}

export default App;
