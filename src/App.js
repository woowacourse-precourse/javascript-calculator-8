import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    let separatorValue = ",:";

    const INPUT = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.");

    // if \n 이 존재한다면 \n을 기준으로 문자열을 분리 (split('\n'))
    // 배열 내부에 두 개의 값이 생성되므로 0번째 index에 커스텀 구분자 존재 ([0])
    // `//`다음인 2번째 index 부터 커스텀 구분자로 처리 (slice(2))
    if (INPUT.includes('\\n')) {
      const CUSTOM_SEPARATOR = INPUT.split('\\n')[0].slice(2,3);
      separatorValue += CUSTOM_SEPARATOR;
      const SPLITED_RESULT = this.splitString(INPUT.split('\\n')[1], separatorValue);
      const SUM_RESULT = this.calculateSum(SPLITED_RESULT);
      Console.print(`결과 : ${SUM_RESULT}`);
    } else {
      const SPLITED_RESULT = this.splitString(INPUT, separatorValue);
      const SUM_RESULT = this.calculateSum(SPLITED_RESULT);
      Console.print(`결과 : ${SUM_RESULT}`);
    }
  }

  splitString(input, separators) {
    const REGEXP_SEPARATOR = new RegExp(`[${separators}]`)
    const SPLITED_RESULT = input.split(REGEXP_SEPARATOR);
    return SPLITED_RESULT;
  }

  calculateSum(SPLITED_RESULT) {
    let sum = 0;

    SPLITED_RESULT.forEach((value) => {
      if(Number(value) <= 0) {
        // 음수나 0이 입력된 경우 에러를 발생
        return console.error("[ERROR] 양수로 구성된 문자열을 입력해야 합니다.");
      }
      sum += Number(value);
    })
    return sum;
  }
}

export default App;
