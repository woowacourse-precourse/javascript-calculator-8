import { Console } from '@woowacourse/mission-utils';

class OutputView {
  printResult(result) {
    Console.print(`결과 : ${result}`);
  }

  printError(error) {
    Console.print(error.message);
  }
}

export default OutputView;
