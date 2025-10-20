import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    async function caculator() {
      try {
        let inputs = await MissionUtils.Console.readLineAsync(
          "덧셈할 문자열을 입력해주세요.\n"
        );
      } catch (e) {
        Console.print(e.message); //error 메세지 출력
        return getString(); //프로그램 재실행
      }

      const result = inputs;
      MissionUtils.Console.print(`결과 : ${result}`);
    }
  }
}

export default App;
