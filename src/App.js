import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const validateInput = (input, delimiter) => {
      const validPattern = new RegExp(`^[0-9${delimiter}]+$`);
      if (!validPattern.test(input)) {
        throw new Error("[ERROR] 잘못된 형식이거나 음수가 포함됐습니다.");
      }
    };

    const input = await MissionUtils.Console.readLineAsync(
      "문자열을 입력하세요: "
    );

    let numbers = [];

    try {
      if (input === "") {
        MissionUtils.Console.print("결과 : 0");
        return;
      } else if (input.startsWith("//")) {
        const delimiter = input[2];
        const value = input.substring(5);
        validateInput(value, delimiter);
        numbers = value.split(delimiter).map(Number);
      } else {
        validateInput(input, /,|:/);
        numbers = input.split(/,|:/).map(Number);
      }
      const sum = numbers.reduce((acc, num) => acc + num, 0);
      MissionUtils.Console.print(`결과 : ${sum}`);
      return;
    } catch (error) {
      console.log(error.message);
      return;
    }
  }
}

export default App;
