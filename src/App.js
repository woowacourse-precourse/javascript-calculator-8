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
      const input = await MissionUtils.Console.readLineAsync(
        [
          "덧셈할 문자열을 입력해 주세요.",
          "",
          "┌─ 입력 가이드 ──────────────────────────────",
          "│ 0) 기본 구분자",
          "│    - 콤마(,)와 콜론(:)은 기본 구분자입니다.",
          "│    - 예시: 1,2:3   →  6",
          "│",
          "│ 1) 단일 커스텀 구분자",
          "│    - 형식: //;<n>숫자",
          "│    - 예시: //;  ⇢  1;2;3  →  6",
          "│",
          "│ 2) 다중/장문 커스텀 구분자 (대괄호 사용)",
          "│    - 형식: //[*][%]  또는  //[abc][de]",
          "│    - 예시: //[;][%]  ⇢  1;2%3  →  6",
          "│",
          "│ 3) 줄바꿈 입력 방법",
          "│    - 실제 줄바꿈 또는 \\n 이스케이프만 허용",
          "│    - 예시: //; ↆ 다음 줄에 1;2",
          "│          또는 //;\\n1;2  (\\n만 인정)",
          "│",
          "│ 4) 공백 포함 구분자 (정확히 지정)",
          "│    - 형식: //[ 구분자 ]",
          "│    - 예시: //[ $]   ⇢  2 $3   →  5",
          "│            //[  ]   ⇢  2  3   →  5 (두 칸 공백)",
          "│",
          "│ ⚠︎ 주의: 비대괄호 + 공백 혼용은 오류",
          "│    - 예: //$ % ^   (X)  →  //[ ][%][^] 로 작성",
          "└────────────────────────────────────────────",
          "입력 > "
        ].join("\n")
      );
      
      // 실제 줄바꿈(엔터)을 허용: 커스텀 구분자 시작인데 한 줄만 입력된 경우, 다음 줄을 추가로 입력받아 결합
      let effectiveInput = input;
      if (effectiveInput && effectiveInput.startsWith('//') &&
          !effectiveInput.includes('\n') && !effectiveInput.includes('\\n')) {
        const nextLine = await MissionUtils.Console.readLineAsync('');
        effectiveInput = `${effectiveInput}\n${nextLine}`;
      }
      
      // 빈 문자열 처리
      if (!effectiveInput || effectiveInput.trim() === '') {
        MissionUtils.Console.print("결과 : 0");
        return;
      }

      // 커스텀 구분자 입력 검증
      if (effectiveInput.startsWith('//')) {
        this.validator.validateCustomInput(effectiveInput);
      } else {
        // 기본 구분자 입력에 대해서만 유효성 검증
        this.validator.validateInput(effectiveInput);
      }

      // 입력 파싱
      const numbers = this.parser.parse(effectiveInput);
      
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
      
      
    } catch (error) {
      console.error(error.message);
      throw error;
    }
  }
}

export default App;
