import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    await Console.readLineAsync('입력값');
    Console.print('결과');
  }
}

export default App;
