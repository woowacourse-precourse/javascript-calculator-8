import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 1. 사용자 입력 받기
    const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

    // 2. 입력값이 비어 있으면 0을 출력하고 종료
    if (input == ""){
      Console.print("결과 : 0");
      return; // 함수 종료
    }

    // 3. (이후 추가할 기능: 문자열 파싱 -> 계산 -> 출력)
    Console.print(`입력값: ${input}`);
  }
}

// App 클래스를 내보내기 (index.js에서 import할 수 있게)
export default App;
