import { Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    //1.값 입력
    Console.print("덧셈할 문자열을 작성하세요.");
    const input = await Console.readLineAsync("");
  }
}
export default App;