import { Console } from "@woowacourse/mission-utils";
import { getNumberFromString } from "./getNumberFromString.js";
class App {
  async run() {
    const input = await Console.readLineAsync("입력: ");
    // Promise로 반환되기에 await를 사용해야한다.

    Console.print(`결과 : ${getNumberFromString(input)}`);
  }
}

export default App;
