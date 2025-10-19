import { Console } from "@woowacourse/mission-utils";

// 상수 정의부입니다.
const ERROR_PREFIX = "[ERROR]";
const DEFAULT_DELIMITERS = [",", ":"];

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
