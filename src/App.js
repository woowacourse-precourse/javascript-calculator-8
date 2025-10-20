import { MissionUtils } from '@woowacourse/mission-utils';
import { chooseDelimiter, extractNumbers } from './parse.js';

class App {
  async run() {
    MissionUtils.Console.print('덧셈할 문자열을 입력해 주세요.');
    const input = await MissionUtils.Console.readLineAsync('');

    const info = chooseDelimiter(input);
    if (info.empty) {
      // 빈 문자열이면 0 출력
      MissionUtils.Console.print('0');
    } else {
      // 추출한 숫자 출력
      const tokens = extractNumbers(input);
      MissionUtils.Console.print(tokens.join(','));
    }
  }
}

export default App;

// 예시 입력 : //;\n1;2;3
// 예시 입력 : 1,2:3
