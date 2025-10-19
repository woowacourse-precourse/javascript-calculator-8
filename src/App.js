import { Console } from "@woowacourse/mission-utils";

// 상수 정의부입니다.
const ERROR_PREFIX = "[ERROR]";
const DEFAULT_DELIMITERS = [",", ":"];

// 입력값을 분석하는 함수입니다.
function paseInput(input) {
  if(input.startsWith("//")) {
    const delimiterEndIndex = input.indexOf("\n");
    const customDelimiter = input.slice(2, delimiterEndIndex);

    if(customDelimiter === "") {
      throw new Error("커스텀 구분자가 올바르지 않습니다.");
    }

    const numberString = input.slice(delimiterEndIndex + 1);
    return {
      delimiters: [customDelimiter],
      numberString,
    };
  }

  return {
    delimiters: DEFAULT_DELIMITERS,
    numberString: input,
  };
}

// App 클래스입니다.
class App {
  async run() {
    try {
      const input = await Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n",
      );
    } catch (error) {
      Console.print(`${ERROR_PREFIX} ${error.message}`);
    }
  }
}

export default App;
