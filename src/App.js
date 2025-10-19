import { Console } from "@woowacourse/mission-utils";
import Validation from './Validation.js';
import Calculator from './Calculator.js';

class App {

  async run() {
    try {
      const input = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');
      
      // 입력 검증
      Validation.validateInput(input);
      
      // 계산 실행
      const result = Calculator.calculate(input);
      Console.print(`결과 : ${result}`);
    } catch(error) {
      throw new Error('[ERROR]');
    }
  }
}

export default App;
