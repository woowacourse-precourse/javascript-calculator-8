import { Console } from "@woowacourse/mission-utils";

export class Output {
  constructor() {
  }

  printResult(result) {
    Console.print(`결과 : ${result}`);
  }
}
