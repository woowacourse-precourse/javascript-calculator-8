import { Console } from "@woowacourse/mission-utils";

class OutputView {
  static printResult(result) {
    Console.print(`결과 : ${result}`);
  }

  static printError(message) {
    Console.print(`[ERROR] ${message}`);
  }
}

export default OutputView;