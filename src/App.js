import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync("문자열을 입력하세요: ") 
    let numbers = []
    if (input.startsWith('//')) {
      const delimiter = input[2];
      
      const value = input.substring(5);

      numbers = value.split(delimiter).map(Number);
    }
    else {
      const value = input === '' ? 0 : input;

      numbers = value.split(/,|:/).map(Number)
    } 
  }
}

export default App;
