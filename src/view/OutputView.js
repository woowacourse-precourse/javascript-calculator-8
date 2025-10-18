import { Console } from '@woowacourse/mission-utils';

class OutputView {
  printResult(number) {
    Console.print(`결과 : ${number}`);
  }

  printErrorMessage(message) {
    Console.print(`[ERROR] ${message}`);
  }
}

export default OutputView;
