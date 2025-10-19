import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  add(stringNumbers) {
    if (!stringNumbers) {
      return 0;
    }

    let delimiterRegex = /,|:/;
    let numbersPart = stringNumbers;

    if (stringNumbers.startsWith("//")) {
      let newLineIndex = stringNumbers.indexOf("\n");
      let newLineLength = 1;

      if (newLineIndex === -1) {
        newLineIndex = stringNumbers.indexOf("\\n");
        newLineLength = 2;
      }

      if (newLineIndex === -1) {
        throw new Error("[ERROR] 커스텀 구분자 형식이 올바르지 않습니다.");
      }

      const customDelimiter = stringNumbers.substring(2, newLineIndex);

      const escapedDelimiter = customDelimiter.replace(
        /[-\/\\^$*+?.()|[\]{}]/g,
        "\\$&"
      );
      delimiterRegex = new RegExp(escapedDelimiter);
      numbersPart = stringNumbers.substring(newLineIndex + newLineLength);
    }

    const numberStrings = numbersPart.split(delimiterRegex);

    let sum = 0;
    for (const s of numberStrings) {
      if (s.trim() === "") {
        continue;
      }

      const num = parseInt(s, 10);

      if (isNaN(num) || num < 0) {
        throw new Error(`[ERROR] 잘못된 값이 입력되었습니다.`);
      }

      sum += num;
    }

    return sum;
  }

  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
    const result = this.add(input);
    MissionUtils.Console.print(`결과 : ${result}`);
  }
}

export default App;
