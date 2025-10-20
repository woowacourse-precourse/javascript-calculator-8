import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      // 입력 받기
      const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

      // 문자열 계산
      const result = this.calculator(input);
      
      // 결과 출력 및 예외 처리
      Console.print(`결과 : ${result}`);
    } catch (error) {
      Console.print(`[ERROR] ${error.message}`);
      throw error;
    }
  }

  // 문자열 덧셈 계산기
  calculator(input) {

    const DEFAULT_DEVIDER = /,|:/;
    const ERROR_INVALID_INPUT = "양의 정수만 입력할 수 있습니다.";
    const ERROR_INVALID_DEVIDER = "문자열에 공백이나 잘못된 구분자가 포함되었습니다.";
    const ERROR_DEVIDER_SYNTAX = "커스텀 구분자 형식이 올바르지 않습니다.";
    const ERROR_DEVIDER_LENGTH = "커스텀 구분자는 공백이 아닌 한 글자여야 합니다.";

    // 입력이 '0'인 경우
    if (input === "") return 0;

    let rest = input;
    let customDevider = null;

    // 커스텀 구분자 설정 및 사용할 문자열 재설정
    if (input.indexOf("//") === 0) {
      const endIndex = input.indexOf('\\n');
      if (endIndex === -1) throw new Error(ERROR_DEVIDER_SYNTAX);

      customDevider = input.slice(2,endIndex);
      if (customDevider.length !== 1) throw new Error(`[ERROR] ${ERROR_DEVIDER_LENGTH}`);
      rest = input.slice(endIndex + 2);
    }

    // 커스텀 구분자를 기본 구분자로 변형
    if (customDevider !== null) {
      rest = rest.replaceAll(customDevider, ",");
    }
    
    // 구분자 외 문자 발견시 에러 발생
    if (rest.replace(/[0-9,:]/g, "") !== "") {
      throw new Error(`[ERROR] ${ERROR_INVALID_DEVIDER}`);
    }

    // 문자열 처리
    const numbers = rest.split(`[ERROR] ${DEFAULT_DEVIDER}`);

    const sum = numbers.reduce((acc,cur)=>{
      const num = Number(cur);

      if (Number.isNaN(num) || num <= 0 || !Number.isInteger(num) ) {
        throw new Error (`[ERROR] ${ERROR_INVALID_INPUT}`);
      }
      
      return acc + num;
    }, 0);

    return sum;
  }

}

export default App;
