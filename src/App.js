import { MissionUtils } from "@woowacourse/mission-utils";

/* 3. ===== 검증(verify) ===== */
function validateInput(numbers) {
    // numbers.length가 1일 경우에 출력되는 배열 ['1,2,3']
    if (numbers.length < 2) {
        throw new Error("[ERROR] ❌ 구분자를 찾을 수 없습니다. ❌");
    }

    // 숫자형으로 변환
    const converted = numbers.map(Number);

    // '2,3' 이런 식이면 숫자 인식을 못하기 때문에 NaN 체크
    if (!converted.every((num) => !isNaN(num))) {
        throw new Error("[ERROR] ❌ 올바른 숫자 형식이 아닙니다. ❌");
    }

    // 음수 필터링
    for (const chk of converted) {
        if (chk < 0) {
            throw new Error("[ERROR] ❌ 음수는 사용할 수 없습니다. ❌");
        }
    }
}

/* 4. ===== 계산 및 출력 ===== */
function calculate(numbers) {
    const convertNumbers = [...numbers].map(Number);
    let result = 0;

    for (let add of convertNumbers) {
        result += add;
    }
    return MissionUtils.Console.print(`결과 : ${result}`);
}

class App {
    async run() {
        /* 1. ===== 입력(input) ===== */
        let input = await MissionUtils.Console.readLineAsync(
            "덧셈할 문자열을 입력해 주세요.\n"
        );

        // [3] 입력 값이 비어있다면 0을 반환
        if (input === "" || input.trim() === "") {
            MissionUtils.Console.print(0);
            return;
        }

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

            validateInput(customDelimiterNums);
            calculate(customDelimiterNums);
        } else {
            validateInput(nums);
            calculate(nums);
        }
    }
}

export default App;
