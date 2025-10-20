import { MissionUtils } from '@woowacourse/mission-utils';
import { chooseDelimiter, extractNumbers, validateNumbers } from './parse.js';
import { sumNumbers } from './calc.js';

class App {
  async run() {
    MissionUtils.Console.print('덧셈할 문자열을 입력해 주세요.');
    const input = await MissionUtils.Console.readLineAsync('');

    const info = chooseDelimiter(input);
    if (info.empty) {
      // 빈 문자열이면 0 출력
      MissionUtils.Console.print('결과 : 0');
    } else {
      // 추출한 숫자 출력
      const tokens = extractNumbers(input); // 추출
      const nums = validateNumbers(tokens); // 검증
      const total = sumNumbers(nums);

      MissionUtils.Console.print(`결과 : ${total}`);
    }
  }
}

export default App;

// 예시 입력 : //;\n1;2;3
// 예시 입력 : 1,2:3
