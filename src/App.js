import { Console } from "@woowacourse/mission-utils";
import { ERROR_MESSAGES, DEFAULT_SEPARATOR, CUSTOM_PREFIX, NEWLINE } from "./constants.js";
import { validAllNumbers, validAllPositive } from "./validation.js";

class App {
  async run() {
    try {
      // 1) 입력 받기
    const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

    // 2) 빈 입력이면 0
    if (input == ""){
      Console.print("결과 : 0");
      return; // 함수 종료
    }

    // 3) 기본 구분자(, :)로 토큰 분리
    //  - trim()으로 공백 제거
    //  - 여기서는 '기본 구분자'만 처리하고, 커스텀을 다음 단계에서 다룰 것!
    const tokens = input.split(DEFAULT_SEPARATOR).map((s) => s.trim());

    // 4) 숫자 아님 검증 + 숫자 배열로 변환
    const numbers = validAllNumbers(tokens);

    // 5) 양수(>0) 검증
    validAllPositive(numbers);

    // 6) 합계 계산
    const total = numbers.reduce((acc, n) => acc + n, 0);

    // 7) 결과 출력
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
}

export default App;