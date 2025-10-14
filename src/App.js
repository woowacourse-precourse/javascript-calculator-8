import { MissionUtils } from "@woowacourse/mission-utils";

class App {
    async run() {
        /* 1. ===== 입력(input) ===== */
        let input = await MissionUtils.Console.readLineAsync(
            "덧셈할 문자열을 입력해 주세요.\n"
        );

        /* 2. ===== 파싱(parsing) ===== */
        const nums = input.split(/[,:]/); // 구분자 적용

        // 커스텀 구분자 적용
        if (input.startsWith("//")) {
            // '\n'을 찾아야 하기 때문에 '\\'을 적용
            const delimiterEndIndex = input.indexOf("\\n");
            const customDelimiter = input[2];

            // '\n' 다음부터 진행
            const actualString = input.substring(delimiterEndIndex + 2);
            const customDelimiterNums = actualString.split(customDelimiter);
        }
    }
}

export default App;
