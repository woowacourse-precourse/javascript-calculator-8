import { MissionUtils } from "@woowacourse/mission-utils";

const CUSTOM_DELIMITER_INDEX = 2;
const DELIMITER_PATTERN_LENGTH = 2;

/* 커스텀 구분자 파싱 */
function parseCustomDelimiter(input) {
    const delimiterEndIndex = input.indexOf("\\n");

    if (delimiterEndIndex === -1) {
        throw new Error("[ERROR] 커스텀 구분자 형식이 잘못되었습니다.");
    }

    const customDelimiter = input[CUSTOM_DELIMITER_INDEX];
    const actualString = input.substring(
        delimiterEndIndex + DELIMITER_PATTERN_LENGTH
    );

    return actualString.split(customDelimiter);
}

/* 검증(verify) */
function validateInput(numbers) {
    // 숫자형 변환
    const converted = numbers.map(Number);

    // NaN 체크 ('2,3' 이런 식이면 숫자 인식을 못하기 때문)
    if (!converted.every((num) => !isNaN(num))) {
        throw new Error("[ERROR] 올바른 숫자 형식이 아닙니다.");
    }

    // 음수 필터링
    for (const chk of converted) {
        if (chk < 0) {
            throw new Error("[ERROR] 음수는 사용할 수 없습니다.");
        }
    }

    return converted;
}

/* 계산 및 출력 */
function calculate(numbers) {
    const result = numbers.reduce((sum, num) => sum + num, 0);
    MissionUtils.Console.print(`결과 : ${result}`);
}

class App {
    async run() {
        /* 입력(input) */
        const input = await MissionUtils.Console.readLineAsync(
            "덧셈할 문자열을 입력해 주세요.\n"
        );

        // 입력 값이 비어있다면 0을 반환
        if (input === "" || input.trim() === "") {
            MissionUtils.Console.print(`결과 : ${0}`);
            return;
        }

        /* 파싱(parsing) */
        const numbers = input.startsWith("//")
            ? parseCustomDelimiter(input)
            : input.split(/[,:]/);

        /* 검증 및 계산 */
        const validateNumbers = validateInput(numbers);
        calculate(validateNumbers);
    }
}

export default App;
