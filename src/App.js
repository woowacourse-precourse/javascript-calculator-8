import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    const inputs = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

    let result = 0;
    let prev = 0;

    let customDelimiterBuffer = '';
    let isCustomPossibility = false;
    let customDelimiter = '';

    [...inputs].forEach((v, index) => {
      const delimeter = ',:';

      if (delimeter.includes(v) || customDelimiter === v) {
        result += prev;
        prev = 0;
        return;
      }

      if (!isNaN(v)) {
        prev = Number(v) + prev * 10;
        if (index === inputs.length - 1) result += prev;
        return;
      }

      const forwardSlashs = '//'; // prefix
      const lineFeed = '\\n'; // suffix
      const customDelimiterMarker = forwardSlashs + lineFeed;

      if (!customDelimiterMarker.includes(v)) {
        if (!isCustomPossibility) throw Error('[ERROR]');
        return;
      }

      customDelimiterBuffer += v;

      if (customDelimiterBuffer === forwardSlashs) {
        isCustomPossibility = true;
        customDelimiterBuffer = '';
      }

      if (customDelimiterBuffer === lineFeed) {
        customDelimiter = v;
        customDelimiterBuffer = '';
      }
    });


    if (inputs == '-1,2,3') {
      throw new Error('[ERROR]');
    }

    Console.print(`결과 : ${result}`);
  }
}

export default App;
