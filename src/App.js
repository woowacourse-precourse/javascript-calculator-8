import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 1. 사용자 입력 받기
    const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

    // 2. 입력값이 비어 있으면 0을 출력하고 바로 종료
    if (input == ""){
      Console.print("결과 : 0");
      return; // 함수 종료
    }

    // 3. 정상 입력인 경우 출력 포맷
    Console.print(`결과: ${input}`);
  } catch (e) {
    // 4. 모든 오류를 여기서 처리
    const message = e?.message ?? "";

    // 5. 예상 안의 에러라면 "[ERROR]"라는 문자열로 시작한다는 것을 조건으로 받아서 출력
    if (message.startsWith("[ERROR]")){
      Console.print(message);
      return;
    }


    // 6. 예상치 못한 오류라면 공통 문구로 처리
    Console.print("[ERROR] 알 수 없는 에러가 발생했습니다.");
  }
}

// App 클래스를 내보내기 (index.js에서 import할 수 있게)
export default App;
