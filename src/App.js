import { Console } from "@woowacourse/mission-utils";

// 상수 정의부입니다.
const ERROR_PREFIX = "[ERROR]";
const DEFAULT_DELIMITERS = [",", ":"];

// 입력값을 분석하는 함수입니다.
function parseInput(input) {
  // "//"로 시작하는 경우는 커스텀 구분자가 있는 경우입니다.
  if(input.startsWith("//")) {
    // 커스텀 구분자를 추출합니다.
    const delimiterEndIndex = input.indexOf("\n");
    const customDelimiter = input.slice(2, delimiterEndIndex);

    if(customDelimiter === "") {
      throw new Error("커스텀 구분자가 올바르지 않습니다.");
    }

    if (numberString === "") {
      throw new Error("숫자 부분이 비어있습니다.");
    }

    const numberString = input.slice(delimiterEndIndex + 1);

    return {
      delimiters: [customDelimiter, ...DEFAULT_DELIMITERS],
      numberString: numberString,
    };
  }
}


class App {
  async run() {
    try {
      // 1. 사용자에게 안내 메시지를 보여주고 키보드 입력을 기다립니다.
      const userInput = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n",
      );

      // 2. 핵심 계산 로직을 담고 있는 함수를 호출하여 결과를 얻습니다.
      const result = calculateSum(userInput);
      
      // 3. 최종 결과를 화면에 출력합니다.
      Console.print(`결과 : ${result}`);

    } catch (error) {
      // 4. `calculateSum` 또는 `parseInput` 함수 등에서 에러가 발생하면 여기서 그 에러를 잡아 메시지를 출력합니다.
      //    이 `catch` 블록이 실행되고 나면 `run` 함수가 종료되므로 프로그램도 자연스럽게 끝납니다.
      Console.print(error.message);
    }
  }
}

export default App;
