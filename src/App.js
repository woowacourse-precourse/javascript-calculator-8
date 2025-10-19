import { Console } from "@woowacourse/mission-utils";
import { validateInput } from "./utils/validator.js";
import { parseNumbers, sumNumbers } from "./utils/calculator.js";

class App {
  async run() {
    let inputString = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

    // 공백 처리 > 공백을 에러가 아닌 사용자의 실수로 판단. -> 값 보정
    inputString = inputString.replace(/ /g, "");

    // 빈 문자열 처리하기
    if (inputString === '') return Console.print(0);

    // 커스텀 구분자가 있는지 확인
    const customPattern = /^\/\/(.+)\\n(.*)$/;
    const isCustomString = inputString.match(customPattern);

    // 있으면 커스텀 구분자 분리 후 나머지 숫자들 기존 inputString 업데이트
    let separator;
    if (isCustomString) {
      separator = isCustomString[1];
      inputString = isCustomString[2];
    }

    // 입력값 검증
    validateInput(inputString, separator);

    // Number형으로 바뀐 배열 생성
    const numbers = parseNumbers(inputString, separator);

    // 합 계산
    const sum = sumNumbers(numbers);

    // 결과 출력
    return Console.print(`결과 : ${sum}`);
  }
}

export default App;
