
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    
    const inputString = await Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
    
    // @ test
    Console.print(`입력값: ${inputString}`);
  }
}

const app = new App();
app.run();

export default App;