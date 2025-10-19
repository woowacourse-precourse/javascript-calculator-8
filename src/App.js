import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      let inputString = "";
      let result = 0;
      let numberArr = [];
      const input = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n"
      );
      inputString = `${input}`;

      if (inputString.startsWith("//") && inputString.includes("\\n")) {
        const delimiter = inputString.charAt(2);
        // 구분자 정의 부분을 제거하고 실제 숫자 부분만 추출
        const NUMBERS_PART = inputString.split("\\n")[1]; // 줄바꿈 이후 부분 추출
        numberArr = NUMBERS_PART.split(delimiter).map(Number);
      } else {
        // 쉼표와 콜론을 구분해서 문자열을 숫자로 변환 후 배열에 저장
        numberArr = inputString.split(/[,:]/).map(Number);
      }

      numberArr.forEach((number) => {
        result += number;
      });

      Console.print(`결과 : ${result}`);
    } catch (error) {
      Console.print(error.message);
    }
  }
}

export default App;
