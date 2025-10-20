import { MissionUtils } from "@woowacourse/mission-utils";
import Parser from "./Parser.js";
import Calculator from "./Calculator.js";
import Validator from "./Validator.js";
import { config, validateConfig, printConfig, isDevelopment, shouldLog } from "./config/env.js";

class App {
  constructor() {
    // 환경 설정 검증
    validateConfig();
    
    // 개발 모드에서 설정 정보 출력
    printConfig();
    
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
      
      // 디버그 로깅
      if (shouldLog('debug') && isDevelopment()) {
        console.log(`🔍 Debug: Parsed numbers: [${numbers.join(', ')}]`);
      }
      
      // 숫자 유효성 검증
      this.calculator.validateNumbers(numbers);
      
      // 최대값 체크
      if (numbers.some(num => num > config.calculator.maxNumber)) {
        throw new Error(`[ERROR] 숫자는 ${config.calculator.maxNumber} 이하여야 합니다.`);
      }
      
      // 숫자 합산
      const result = this.calculator.sum(numbers);
      
      // 결과 출력
      const formattedResult = this.calculator.formatResult(result);
      MissionUtils.Console.print(formattedResult);
      
      // 성공 로깅
      if (shouldLog('info')) {
        console.log(`✅ Calculation completed: ${formattedResult}`);
      }
      
    } catch (error) {
      console.error(error.message);
      throw error;
    }
  }
}

export default App;
