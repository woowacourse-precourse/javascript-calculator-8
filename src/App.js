import { MissionUtils } from "@woowacourse/mission-utils";
import Parser from "./Parser.js";
import Calculator from "./Calculator.js";
import Validator from "./Validator.js";

class App {
  constructor() {
    this.parser = new Parser();
    this.calculator = new Calculator();
    this.validator = new Validator();
  }

  async run() {
    try {
      const input = await MissionUtils.Console.readLineAsync("덧셈할 문자열을 입력해 주세요.");
      
      // 빈 문자열 처리
      if (!input || input.trim() === '') {
        MissionUtils.Console.print("결과 : 0");
        return;
      }

      // 커스텀 구분자 입력 검증
      if (input.startsWith('//')) {
        this.validator.validateCustomInput(input);
      } else {
        // 기본 구분자 입력에 대해서만 유효성 검증
        this.validator.validateInput(input);
      }

      // 입력 파싱
      const numbers = this.parser.parse(input);
      
      // 숫자 유효성 검증
      this.calculator.validateNumbers(numbers);
      
      // 숫자 합산
      const result = this.calculator.sum(numbers);
      
      // 결과 출력
      const formattedResult = this.calculator.formatResult(result);
      MissionUtils.Console.print(formattedResult);
      
    } catch (error) {
      console.error(error.message);
      throw error;
    }
  }
}

export default App;
