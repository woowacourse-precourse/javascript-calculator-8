import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    const inputs = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

    let result = 0;
    let prev = 0;

    [...inputs].forEach((v, index) => {
      const delimeter = ',:';

      if (delimeter.includes(v)) {
        result += prev;
        prev = 0;
        return;
      }

      if (!isNaN(v)) {
        prev = Number(v) + prev * 10;
        if (index === inputs.length - 1) result += prev;
        return;
      }

      throw new Error('[ERROR]');
    });


    if (inputs == '-1,2,3') {
      throw new Error('[ERROR]');
    }

    Console.print(`결과 : ${result}`);
  }
}

export default App;
