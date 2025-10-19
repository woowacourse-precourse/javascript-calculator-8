import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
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
      if (tokens.some((t) => t === "")) {
        throw new Error("[ERROR] 잘못된 구분자 사용 또는 누락된 숫자입니다.");
      }

      if (tokens.some((t) => !/^[0-9]+$/.test(t))) {
        throw new Error("[ERROR] 입력은 구분자와 양의 정수로만 구성되어야 합니다.");
      }
      
      if (tokens.some((t) => Number(t) <= 0)) {
        throw new Error("[ERROR] 0 또는 음수는 입력할 수 없습니다.");
      }
      const sum = tokens.reduce((acc, cur) => acc + Number(cur), 0);

      Console.print(`결과 : ${sum}`);
    } catch (err) {
      throw new Error("[ERROR] 실행 중 에러가 발생했습니다.");
    }

  }
}

export default App;
