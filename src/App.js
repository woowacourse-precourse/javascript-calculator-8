import { Console } from '@woowacourse/mission-utils';
import Parser from './Parser';

class App {
  async run() {
    try {
      const input = await Console.readLineAsync('프롬프트');

      const parser = new Parser();
      const numbers = parser.parseAndSplit(input);
      //파서 - 문자열 배열로 나누기

      const validator = new Validator();
      const validNumbers = validator.validate(numbers);
      //유효성 검증, validNumbers는 유효성 검증이 끝난 숫자들로 더하기만 하면 됨

      const result = validNumbers.reduce((a, b) => {
        return a + Number(b);
      }, 0);
      //더하기(최종 결과 도출)

      Console.print(result);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
