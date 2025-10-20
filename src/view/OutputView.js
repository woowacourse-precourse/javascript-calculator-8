import { Console } from '@woowacourse/mission-utils';

class OutputView {
  printResult(number) {
    Console.print(`결과 : ${number}`);
  }

  printError(message) {
    Console.print(`${message}`);
  }
}

export default OutputView;
