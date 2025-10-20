import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  async run() {
    MissionUtils.Console.print('덧셈할 문자열을 입력해 주세요.');
    const input = await MissionUtils.Console.readLineAsync('');

    const result = input;
    MissionUtils.Console.print('결과: ' + result);

    if (typeof MissionUtils.Console.close === 'function') {
      MissionUtils.Console.close();
    }
  }
}

export default App;

// 예시 입력 : //;\n1;2;3
// 예시 입력 : 1,2:3
