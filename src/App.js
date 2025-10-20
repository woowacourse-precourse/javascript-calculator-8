import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const input = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');
      const result = this.add(input);
      Console.print(`결과 : ${result}`);
    } catch (error) {
      const message = error?.message ?? '[ERROR] 알 수 없는 오류가 발생했습니다.';
      Console.print(message);
    }
  }

  add(input) {
    if (input == null) {
      return 0;
    }


    const text = String(input).replace(/\s+/g, '');
    if (text === '') {
      return 0;
    }

    return 0;
  }
}

export default App;
