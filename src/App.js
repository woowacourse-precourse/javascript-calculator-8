import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
      const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");

      if (input === "") {
        Console.print("결과 : 0");
        return;
      }

      const splitter = /[,:]/;
      const tokens = input.split(splitter);

      const sum = tokens.reduce((acc, cur) => acc + Number(cur), 0);
      Console.print(`결과 : ${sum}`);
    
  }
}

export default App;
