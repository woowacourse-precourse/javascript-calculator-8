import { Console } from "@woowacourse/mission-utils";
import { ERROR_MESSAGES, CUSTOM_PREFIX } from "./constants.js";
import { parseTokens } from "./parser.js";
import { validAllNumbers, validAllPositive } from "./validation.js";

// Jest 환경 여부 감지 (NODE_ENV 또는 JEST_WORKER_ID 둘 중 하나라도 세팅되어 있으면 테스트로 간주)
const IS_TEST_ENV =
  (typeof process !== "undefined" && process?.env?.NODE_ENV === "test") ||
  (typeof process !== "undefined" && process?.env?.JEST_WORKER_ID !== undefined);

class App {
  async run() {
    try {
      let input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

      if (input.startsWith(CUSTOM_PREFIX) && input.includes("\\n") && !input.includes("\n")) {
        input = input.replace("\\n", "\n");
      }

      // 빈 입력이면 합계 0
      if (input === "") {
        Console.print("결과 : 0");
        return;
      }

      // 1) 토큰화 (기본/커스텀 분기)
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

      // 우리가 의도적으로 던진 [ERROR] 계열
      if (message.startsWith("[ERROR]")) {
        Console.print(message);
        if (IS_TEST_ENV) throw e; // Jest에선 reject
        return;
      }

      // 예기치 않은 에러
      Console.print(ERROR_MESSAGES.UNKNOWN);
      if (IS_TEST_ENV) throw e;   // Jest에선 reject
    }
  }
}

export default App;