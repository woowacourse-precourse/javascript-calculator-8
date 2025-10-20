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

    if (input === "") return 0;

    return input;
  }

}

export default App;
