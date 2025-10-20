import { Console } from "@woowacourse/mission-utils";
import StringAddCalculator from "./StringAddCalculator.js"; // StringAddCalculator 가져오기

class App {
  // 11번 기능
  async run() {
    // 9번 기능
    const inputString = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
    
    try {
        // 분리된 계산기 클래스의 add 함수를 호출하여 계산
        const result = StringAddCalculator.add(inputString); 
        
        // 10번 기능
        Console.print(`결과 : ${result}`);
        
    } catch (error) {
        // 7, 8번 예외 처리 발생 시 메시지 출력
        Console.print(error.message); 
    }
  }
}

export default App;