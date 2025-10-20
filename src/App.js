import { Console, MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    let input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해주세요.\n"
    );

    const op = [",", ":"]; //기본 연산자 선언

    if (input === "finish") {
      //종료 로직 구현
      return;
    } else if (input.startsWith("//")) {
      const match = input.match(/^\/\/(.)\\n/); //커스텀 구분자 문법 확인

      if (!match) throw new Error("[Error]");
      op.push(match[1]); //형식에 맞다면 해당 연산자를 연산자 배열에 넣기

      // 커스텀 구분자 부분 제거
      input = input.substring(match[0].length);
    }

    //연산자 배열로 input split (정규식 특수문자 이스케이프 필요)
    const escapedOp = op.map((o) => o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    input = input.split(new RegExp(escapedOp.join("|")));

    let sum = 0;

    for (const x of input) {
      const num = Number(x);
      if (isNaN(num) || x.trim() === "") continue; // 숫자가 아니거나 빈 문자열이면 스킵
      sum += num;
    }

    MissionUtils.Console.print(`결과 : ${sum}`);
  }
}

export default App;
