import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const s = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
    const st = new Set([",", ":"]);

    let temp = "";
    for (let i=0; i < s.length; i++) {
      if (s[i] >= "0" && s[i] <= "9") {
        temp += s[i];
      } else {
        if (st.has(s[i])) {
          cnt += Number(temp);
          temp = "";
        } else {
          throw new Error("[ERROR]");
        }
      }
    }
    cnt += Number(temp);

    Console.print(`결과 : ${cnt}`);
  }
}

export default App;
