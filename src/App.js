import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 숫자 유효성 검사 함수
    const validateNumber = (numStr) => {
      // 빈 문자열 또는 NaN 체크
      if (numStr === "" || isNaN(numStr)) {
        throw new Error("[ERROR] 잘못된 문자열입니다.");
      }

      // 소수점 끝 체크
      if (numStr.toString().endsWith(".")) {
        throw new Error("[ERROR] 숫자 끝에 소수점이 있습니다.");
      }

      // 양수 체크
      const num = parseFloat(numStr);
      if (num <= 0) {
        throw new Error("[ERROR] 양수가 아닙니다.");
      }

      return num;
    };
    try {
      let inputString = "";
      let result = 0;
      let numberArr = [];
      const input = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n"
      );
      inputString = `${input}`;

      // 빈 문자열 처리 - 0 반환
      if (!inputString || inputString.trim() === "") {
        Console.print(`결과 : 0`);
        return;
      }

      if (inputString.startsWith("//") && inputString.includes("\\n")) {
        const DELIMITER = inputString.charAt(2); // 구분자 추출
        const NUMBERS_PART = inputString.split("\\n")[1]; // 줄바꿈 이후 부분 추출
        numberArr = NUMBERS_PART.split(DELIMITER).map(Number);
      } else {
        // 쉼표와 콜론을 구분해서 문자열을 숫자로 변환 후 배열에 저장
        numberArr = inputString.split(/[,:]/).map(Number);
      }

      numberArr.forEach((number) => {
        result += validateNumber(number);
      });

      Console.print(`결과 : ${result}`);
    } catch (error) {
      throw new Error(error.message);
    }
  }
}

export default App;
