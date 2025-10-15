import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      const input = await MissionUtils.Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n"
      );
      const separatorArray = [":", ","];
      let targetInput = this.addCustomSeperator(input, separatorArray);

      const result = this.calculate(targetInput, separatorArray);

      MissionUtils.Console.print(`결과 : ${result}`);
    } catch {
      MissionUtils.Console.print("[ERROR]");
    }
  }

  addCustomSeperator(input, separatorArray) {
    if (!input.startsWith("//")) {
      return input;
    }
    const customSeperatorEndIndex = input.indexOf("\\n");

    // "//"는 있지만 "\n"이 없는 경우
    if (customSeperatorEndIndex === -1) {
      throw new Error();
    }
    const customSeperator = input.substring(2, customSeperatorEndIndex);

    if (!customSeperator) {
      throw new Error();
    }

    separatorArray.push(customSeperator);
    return input.substring(customSeperatorEndIndex + 2);
  }

  calculate(input, separatorArray) {
    if (input === "") {
      return 0;
    }

    let processedInput = input;

    // 구분자 배열의 첫번째로 통일
    separatorArray.forEach((separator, index) => {
      processedInput = processedInput.split(separator).join(separatorArray[0]);
    });

    const numbers = processedInput.split(separatorArray[0]);

    const sum = numbers.reduce((acc, number) => {
      return acc + parseInt(number, 10);
    }, 0);

    return sum;
  }
}

export default App;
