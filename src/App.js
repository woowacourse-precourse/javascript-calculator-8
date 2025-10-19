import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
      const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
      const customInput = input.replace(/\\n/g, "\n").replace(/\r\n?/g, "\n");
      
      if (customInput === "") {
        Console.print("결과 : 0");
        return;
      }
      let customCh = null;
      let numString = customInput;

      if (customInput.startsWith("//")) {
        const match = customInput.match(/^\/\/(.)\n([\s\S]*)$/);
        if (!match) {
          throw new Error("[ERROR] 커스텀 구분자 형식이 잘못되었습니다.");
        }

        customCh = match[1];
        numString = match[2]; 
      }

      const escape = (ch) => ch.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
      const seps = customCh ? ",:" + customCh : ",:";
      const splitter = new RegExp(`[${escape(seps)}]`);

      const tokens = numString.split(splitter);
      const sum = tokens.reduce((acc, cur) => acc + Number(cur), 0);

      Console.print(`결과 : ${sum}`);
    
  }
}

export default App;
