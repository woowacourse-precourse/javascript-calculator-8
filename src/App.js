import { Console } from "@woowacourse/mission-utils";
import { ERROR_MESSAGES, DEFAULT_SEPARATOR, CUSTOM_PREFIX, NEWLINE } from "./constants.js";
import { validAllNumbers, validAllPositive } from "./validation.js";

class App {
  async run() {
    try {
      // 1) 입력 받기
      const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

      // 2) 빈 입력이면 0
      if (input === "") {
        Console.print("결과 : 0");
        return;
      }

      let tokens = [];

      // 3) 커스텀 구분자 모드: 입력이 // 으로 시작하는가?
      if (input.startsWith(CUSTOM_PREFIX)) {
        const nlIdx = input.indexOf(NEWLINE);
        // "\n"이 없다면 형식 오류
        if (nlIdx === -1) {
          throw new Error(ERROR_MESSAGES.INVALID_CUSTOM);
        }
        const sep = input.slice(2, nlIdx);       // 예: ";"
        const body = input.slice(nlIdx + 1);     // 예: "1;2;3"

        // (선택 안전장치) 구분자가 빈 문자열이면 형식 오류로 처리
        if (sep.length === 0) {
          throw new Error(ERROR_MESSAGES.INVALID_CUSTOM);
        }

        tokens = body.split(sep).map((s) => s.trim());
      } else {
        // 4) 기본 구분자 모드(쉼표/콜론)
        tokens = input.split(DEFAULT_SEPARATOR).map((s) => s.trim());
      }

      // 5) 숫자 아님 검증 + 숫자 배열로 변환
      const numbers = validAllNumbers(tokens);

      // 6) 양수 검증
      validAllPositive(numbers);

      // 7) 합계 계산
      const total = numbers.reduce((acc, n) => acc + n, 0);

      // 8) 결과 출력
      Console.print(`결과 : ${total}`);
    } catch (e) {
      const message = e?.message ?? "";
      if (message.startsWith("[ERROR]")) {
        Console.print(message);
        return;
      }
      Console.print(ERROR_MESSAGES.UNKNOWN);
    }
  }
}

export default App;