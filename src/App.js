import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      // MissionUtils.Console.readLine 출력 양식
      // 문제 출력 양식 : 덧셈할 문자열을 입력해 주세요.
      let input = await MissionUtils.Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n"
      );

      // delimiters : 구분자를 담는 배열
      // 기본 구분자 : , 와 :
      // 커스텀 구분자 : 파싱 후 구분자 배열에 추가
      const delimiters = [",", ":"];

      // 문자열 안에 //로 시작하는 부분이 있는지 확인
      if (
        input.indexOf("//") >= 0 &&
        input.indexOf("\\n") >= 0 &&
        input.indexOf("\\n") >= input.indexOf("//")
      ) {
        // 커스텀 구분자 하나를 구분자 배열에 추가
        const customDelimiter = input.match(/\/\/(.+)\\n/);

        // 만약 \n와 // 사이에 글자 개수가 customDelimiter[1] : 커스텀 구분자의 크기가 맞지 않다면 오류
        if (
          input.indexOf("\\n") !== -1 &&
          input.indexOf("\\n") - 2 - input.indexOf("//") !==
            customDelimiter[1].length
        )
          throw new Error("[ERROR] 형식 오류 입니다.");

        input = input.replaceAll(customDelimiter[0], "");
        delimiters.push(customDelimiter[1]);
      }

      // 입력 받은 문자열 중 구분자가 구분자 배열에 존재하면 ,으로 바꿈
      for (const delimiter of delimiters)
        input = input.replaceAll(delimiter, ",");

      // numbers : 문자열의 숫자를 담는 배열
      // 문자열에서 구분자를 토대로 파싱 후 numbers에 들어감
      const numbers = input.split(",").map(Number);

      // 숫자에 음수 제외하기
      for (const number of numbers) {
        if (number < 0 || isNaN(number))
          throw new Error("[ERROR] 숫자에 잘못된 값이 포함되어 있습니다.");
      }

      // 결과값
      let answer = numbers.reduce((acc, cur) => acc + cur, 0);

      MissionUtils.Console.print(`결과 : ${answer}`);
    } catch (error) {
      MissionUtils.Console.print(`[ERROR] ${error.message}`);
      throw error;
    }
  }
}

export default App;
