import { Console } from "@woowacourse/mission-utils";
import { ERROR_MESSAGES, DEFAULT_SEPARATOR, CUSTOM_PREFIX, NEWLINE } from "./constants.js";
import { validAllNumbers, validAllPositive } from "./validation.js";

class App {
  async run() {
    const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

    if (input == ""){
      Console.print("결과 : 0");
      return; // 함수 종료
    }

    // - 기본 구분자 파싱: DEFAULT_SEPARATOR 이용
    // - 커스텀 구분자 파싱: CUSTOM_PREFIX + NEWLINE 이용
    // - 검증: validAllNumbers, validAllPositive 순으로 적용
    // - 합계 계산 후 "결과 : X" 출력
    Console.print(`결과: ${input}`);
  } catch (e) {
    const message = e?.message ?? "";

    // 예상 안의 에러라면 "[ERROR]"라는 문자열로 시작한다는 것을 조건으로 받아서 출력
    if (message.startsWith("[ERROR]")){
      Console.print(message);
      return;
    }
    // 6. 예상치 못한 오류라면 공통 문구로 처리
    Console.print(ERROR_MESSAGES.UNKNOWN);
  }
}

export default App;
