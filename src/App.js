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

      const op = [",", ":"]; //기본 연산자 선언

      if (typeof input != "string")
        throw new Error("[Error]"); //string 형식이 아니면 error
      else if (input == "finish") {
        //종료 로직 구현
        return;
      } else if (input.includes("//")) {
        const match = str.match(/^\/\/(.)\\n/); //커스텀 구분자 문법 확인

        if (match.empty()) throw new Error("[Error]");
        op.push(match[1]); //형식에 맞다면 해당 연산자를 연산자 배열에 넣기
      }

      const result = inputs;
      MissionUtils.Console.print(`결과 : ${result}`);
    }
  }
}

export default App;
