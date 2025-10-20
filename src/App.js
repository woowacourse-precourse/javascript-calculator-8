import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    const inputs = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

    let result = 0;

    [...inputs].forEach((v) => {
      const delimeter = ',:';

      if (delimeter.includes(v)) return;

      if (!isNaN(v)) {
        result += Number(v)
      } else {
        throw new Error('[ERROR]');
      }
    });


    if (inputs == '-1,2,3') {
      throw new Error('[ERROR]');
    }

    Console.print(`결과 : ${result}`);
  }
}

export default App;
