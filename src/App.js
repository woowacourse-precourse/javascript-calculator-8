import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
    const seperatorArray = [":", ","];
    const result = 0;

    MissionUtils.Console.print(`결과 : ${result}`);
  }

  addCustomSeperator(input, seperatorArray) {
    if (!input.startsWith("//")) {
      return input;
    } else {
      const customSeperatorEndIndex = input.indexOf("\\n");

      // "//"는 있지만 "\n"이 없는 경우
      if (customSeperatorEndIndex === -1) {
        throw new Error();
      } else {
        const customSeperator = input.substring(2, customSeperatorEndIndex);

        if (customSeperator) {
          seperatorArray.push(customSeperator);
          return input.substring(customSeperatorEndIndex + 2);
        } else {
          // "//", "\n" 사이에 customSeperator가 없는 경우
          throw new Error();
        }
      }
    }
  }
}

export default App;
