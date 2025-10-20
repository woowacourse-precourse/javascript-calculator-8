import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 입력 받기
    const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

    // 문자열 계산
    const result = this.calculator(input);
    
    // 결과 출력 및 예외 처리
    Console.print(`결과 : ${result}`);
  } catch (error) {
    Console.print(`[ERROR] ${error.message}`);
  }

  // 문자열 덧셈 계산기
  calculator(input) {

    const DEFAULT_DEVIDER = /,|:/;
    const ERROR_INVALID_INPUT = "양의 정수만 입력할 수 있습니다.";
    const ERROR_INVALID_DEVIDER = "문자열에 공백이나 잘못된 구분자가 포함되었습니다.";

    if (input === "") return 0;

    if (input.replace(/[0-9,:]/g, "") !== "") {
      throw new Error(ERROR_INVALID_DEVIDER);
    }

    const numbers = input.split(DEFAULT_DEVIDER);

    const sum = numbers.reduce((acc,cur)=>{
      const num = Number(cur);

      if (isNaN(num) || num <= 0 || !Number.isInteger(num) ) {
        throw new Error (ERROR_INVALID_INPUT);
      }
      
      return acc + num;
    }, 0);

    return sum;
  }

}

export default App;
