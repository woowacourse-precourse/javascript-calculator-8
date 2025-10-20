import { Console } from "@woowacourse/mission-utils";
import {
  ERROR_MESSAGES,
  DEFAULT_SEPARATOR,
  CUSTOM_PREFIX,
  NEWLINE,
} from "./constants.js";
import { validAllNumbers, validAllPositive } from "./validation.js";

class App {
  async run() {
    try {
      let input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

      // 콘솔 수동 테스트에서 "\\n"을 실제 개행으로 치환
      if (input.startsWith(CUSTOM_PREFIX) && !input.includes("\n") && input.includes("\\n")) {
        input = input.replace("\\n", "\n");
      }

      // 빈 문자열 처리
      if (input === "") {
        Console.print("결과 : 0");
        return;
      }

      let tokens = [];

      // ✅ 커스텀 구분자 모드
      if (input.startsWith(CUSTOM_PREFIX)) {
        const nlIdx = input.indexOf(NEWLINE);
        if (nlIdx === -1) throw new Error(ERROR_MESSAGES.INVALID_CUSTOM);

        const sep = input.slice(2, nlIdx);   // 커스텀 구분자
        const body = input.slice(nlIdx + 1); // 본문
        if (sep.length === 0) throw new Error(ERROR_MESSAGES.INVALID_CUSTOM);

        // ✅ 혼용 금지 정책
        const isSepComma = sep === ",";
        const isSepColon = sep === ":";
        const hasComma = body.includes(",");
        const hasColon = body.includes(":");

        if (isSepComma && hasColon) {
          throw new Error(ERROR_MESSAGES.INVALID_MIXED_DELIMITER);
        }
        if (isSepColon && hasComma) {
          throw new Error(ERROR_MESSAGES.INVALID_MIXED_DELIMITER);
        }
        if (!isSepComma && !isSepColon && (hasComma || hasColon)) {
          throw new Error(ERROR_MESSAGES.INVALID_MIXED_DELIMITER);
        }

        tokens = body.split(sep).map((s) => s.trim());
      }

      // ✅ 기본 구분자 모드
      else {
        tokens = input.split(DEFAULT_SEPARATOR).map((s) => s.trim());
      }

      // ✅ 숫자/양수 검증
      const numbers = validAllNumbers(tokens);
      validAllPositive(numbers);

      // ✅ 합산
      const total = numbers.reduce((acc, n) => acc + n, 0);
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
