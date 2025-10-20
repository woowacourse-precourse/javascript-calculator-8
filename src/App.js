import { MissionUtils } from '@woowacourse/mission-utils';
import { chooseDelimiter } from './parse.js';

class App {
  async run() {
    MissionUtils.Console.print('덧셈할 문자열을 입력해 주세요.');
    const input = await MissionUtils.Console.readLineAsync('');

    const { empty, delimiter } = chooseDelimiter(input);

    if (empty) {
      MissionUtils.Console.print('0');
    } else {
      MissionUtils.Console.print(delimiter);
    }
  }
}

export default App;

// 예시 입력 : //;\n1;2;3
// 예시 입력 : 1,2:3
