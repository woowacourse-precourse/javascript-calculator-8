import { Console } from "@woowacourse/mission-utils";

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

    // 음수 검사
    if (/-(\d+)/.test(inputString)) throw new Error('[ERROR] 음수는 입력 불가입니다.');

    // 문자가 들어갔는지 검사
    if (/[a-zA-Zㄱ-ㅎ가-힣]/.test(inputString)) throw new Error('[ERROR] 문자는 입력 불가입니다.') 

    // 올바른 구분자가 아님 (,나 :가 아닌 다른 기호가 있는 지 확인)
    if (!new RegExp(`^[${separator},:0-9]+$`).test(inputString)) throw new Error('[ERROR] 올바른 구분자가 아닙니다.');

    // 구분자와 양수로 구성된 문자열이 아닐 경우
    if (!/[0-9]/.test(inputString)) throw new Error('[ERROR] 숫자가 있어야 합니다.');

    // 커스텀 구분자와 기본 구분자를 합친 최종 구분자로 문자열 자르기
    const resultArr = inputString.split(new RegExp(`[${separator},:]`));

    // 연속된 구분자
    if (resultArr.includes('')) throw new Error('[ERROR] 올바른 구분자가 아닙니다.');

    // 합 구하기
    const sum = resultArr.reduce((acc, num) => parseInt(acc) + parseInt(num));
    return Console.print(`결과 : ${sum}`);
  }
}

export default App;
