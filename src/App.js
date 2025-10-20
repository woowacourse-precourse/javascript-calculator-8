import { Console } from "@woowacourse/mission-utils";

class App {
    async run() {
        /* 문자열 입력 */
        let input = await Console.readLineAsync(
            "덧셈할 문자열을 입력해 주세요.\n"
        );

        // 예외처리 - 빈 문자열을 입력한 경우
        if (input === "") {
            Console.print("결과 : 0");
            return;
        }

        /* 커스텀 구분자 추가 */
        let custom = "";
        let customForm = input.match(/\/\/.*\\n/);

        if (customForm) {
            // 예외처리 - 커스텀 구분자 지정이 잘못된 경우
            if (customForm.index !== 0) {
                throw new Error(
                    "[ERROR] 커스텀 구분자 지정 형식은 맨 앞에 작성해야 합니다."
                );
            }
            if (customForm[0].length !== 5) {
                throw new Error(
                    "[ERROR] 커스텀 구분자는 한 개 작성해야 합니다."
                );
            }
            if (customForm[0][2] === "," || customForm[0][2] === ":") {
                throw new Error(
                    "[ERROR] 기본 구분자는 커스텀 지정자에 작성할 수 없습니다."
                );
            }

            custom = `|${input[2]}`;
            input = input.slice(5);
        }

        // 예외처리 - 지정된 구분자 외에 다른 문자가 포함된 경우
        let delimiter = new RegExp(`,|:${custom}`);
        let pattern = new RegExp(`\\d,|:${custom}`);
        if (!pattern.test(input)) {
            throw new Error(
                "[ERROR] 지정된 구분자 외에 다른 문자가 포함되어 있습니다."
            );
        }

        /* 숫자 분리 */
        let number = input.split(delimiter);

        // 예외처리 - 숫자에 0을 입력한 경우
        if (number.includes("0")) {
            throw new Error("[ERROR] 양수만 입력할 수 있습니다.");
        }
        number = number.map((num) => +num);

        /* 계산 및 결과 반환 */
        let answer = number.reduce((sum, num) => (sum += +num));
        Console.print(`결과 : ${answer}`);
    }
}

export default App;
