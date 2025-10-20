import { Console } from "@woowacourse/mission-utils";
import { ERROR_MESSAGES, CUSTOM_PREFIX } from "./constants.js";
import { parseTokens } from "./parser.js";
import { validAllNumbers, validAllPositive } from "./validation.js";

class App {
  async run() {
    try {
      let input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

      // 수동 테스트 편의: 사용자가 "\\n"을 입력했다면 실제 개행으로 치환
      if (input.startsWith(CUSTOM_PREFIX) && input.includes("\\n") && !input.includes("\n")) {
        input = input.replace("\\n", "\n"); // 한 번 치환이면 충분
      }

      // 빈 입력이면 합계 0
      if (input === "") {
        Console.print("결과 : 0");
        return;
      }

      // 1) 토큰화 (기본/커스텀 분기 + 혼용 정책 포함)
      const tokens = parseTokens(input);

      // 2) 숫자 변환/검증 → 3) 양수 검증
      const numbers = validAllNumbers(tokens);
      validAllPositive(numbers);

      // 4) 합계 계산
      const total = numbers.reduce((acc, n) => acc + n, 0);

      // 5) 결과 출력 (정확한 포맷)
      Console.print(`결과 : ${total}`);
    } catch (e) {
      const message = e?.message ?? "";
      if (message.startsWith("[ERROR]")) {
        Console.print(message);
        return; // 재던지기 금지
      }
      Console.print(ERROR_MESSAGES.UNKNOWN);
    }
  }
}

export default App;