import { Console } from "@woowacourse/mission-utils";
import { getNumberFromString } from "./getNumberFromString.js";
import { catchError } from "./catchError.js";
import { calculationSum } from "./calculationSum.js";

class App {
  async run() {
    const input = await Console.readLineAsync("입력: ");
    // Promise로 반환되기에 await를 사용해야한다.

    const numbers = getNumberFromString(input);
    catchError(numbers);

    Console.print(`결과 : ${calculationSum(numbers)}`);
  }
}

export default App;
