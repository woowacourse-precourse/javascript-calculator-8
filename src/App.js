import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    let inputString = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');
    
    // 커스텀 구분자가 있는지 확인
    const customPattern = /^\/\/(.+)\\n(.*)$/;
    const isCustomString = inputString.match(customPattern);

    // 있으면 커스텀 구분자 분리 후 나머지 숫자들 기존 inputString 업데이트
    let separator;
    if (isCustomString) {
      separator = isCustomString[1];
      inputString = isCustomString[2];
    }

    // 커스텀 구분자와 기본 구분자를 합친 최종 구분자로 문자열 자르기
    const resultArr = inputString.split(new RegExp(`[${separator},:]`));
    Console.print(`최종 구분자로 나눈 결과: ${resultArr}`);

    // 합 구하기
    const sum = resultArr.reduce((acc, num) => parseInt(acc) + parseInt(num));
    Console.print(sum);
  }
}

export default App;
