import { Console } from '@woowacourse/mission-utils';

function isNumeric(value) {
  return !Number.isNaN(Number(value));
}

function isDelimeter(v, customDelimiter = '') {
  const delimeter = ',:';

  if (delimeter.includes(v) || customDelimiter === v) return true;

  return false;
}

class App {
  async run() {
    try {
      const inputs = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

      let result = 0;
      let prev = 0;

      let customDelimiterBuffer = '';
      let isCustomPossibility = false;
      let customDelimiter = '';

      [...inputs].forEach((v, index) => {
        if (isNumeric(v)) {
          prev = Number(v) + prev * 10;
          if (index === inputs.length - 1) result += prev;
          return;
        }

        if (isDelimeter(v, customDelimiter)) {
          result += prev;
          prev = 0;
          return;
        }

        const forwardSlashs = '//'; // prefix
        const lineFeed = '\\n'; // suffix
        const customDelimiterMarker = forwardSlashs + lineFeed;

        if (!customDelimiterMarker.includes(v)) {
          if (!isCustomPossibility) throw Error();
          return;
        }

        customDelimiterBuffer += v;

        if (customDelimiterBuffer === forwardSlashs) {
          isCustomPossibility = true;
          customDelimiterBuffer = '';
        }

        if (customDelimiterBuffer === lineFeed) {
          customDelimiter = v;
          isCustomPossibility = false;
          customDelimiterBuffer = '';
        }
      });

      Console.print(`결과 : ${result}`);
    } catch (e) {
      throw Error('[ERROR]');
    }
  }
}

export default App;
