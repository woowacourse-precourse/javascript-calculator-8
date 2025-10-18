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

      const { delimiters, body } = this.parseInput(input);

      Console.print('결과 : 0');
    } catch (err) {
      const msg = err?.message ?? '[ERROR] 알 수 없는 오류가 발생했습니다.';
      const output = msg.startsWith('[ERROR]') ? msg : `[ERROR] ${msg}`;
      Console.print(output);
    }
  }

  parseInput(input) {
    const match = input.match(/^\/\/(.+)\n([\s\S]*)$/);
    if (match) {
      const delimiterSpec = match[1];
      const body = match[2];

      if (!delimiterSpec) {
        throw new Error('[ERROR] 커스텀 구분자가 비어 있습니다.');
      }
      return { delimiters: [delimiterSpec], body };
    }

    return { delimiters: [',', ':'], body: input };
  }
}

export default App;
