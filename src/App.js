import { Console } from "@woowacourse/mission-utils";

class App {
    async run() {
        /* 문자열 입력 */
        let input = await Console.readLineAsync(
            "덧셈할 문자열을 입력해 주세요.\n"
        );

        /* 예외처리 1 - 빈 문자열을 입력한 경우 */
        if (input === "") {
            Console.print("결과 : 0");
            return;
        }

        /* 커스텀 구분자 추가 */
        let custom = "";
        if (input.slice(0, 2) === "//" && input.slice(3, 5) === "\\n") {
            custom = `|${input[2]}`;
            input = input.slice(5);
        }

        /* 숫자 분리 */
        let delimiter = new RegExp(`,|:${custom}`);
        let number = input.split(delimiter);
        number = number.map((num) => +num);

        /* 계산 및 결과 반환 */
        let answer = number.reduce((sum, num) => (sum += num));
        Console.print(`결과 : ${answer}`);
    }
}

export default App;
