import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const s = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
    const st = new Set([",", ":"]);
    Console.print(`결과 : `);
  }
}

export default App;
