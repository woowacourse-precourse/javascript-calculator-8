import { MissionUtils } from '@woowacourse/mission-utils';
import { INPUT_MESSAGE, OUTPUT_MESSAGE } from './constant';

class IOManager {
  static async input() {
    const input = await MissionUtils.Console.readLineAsync(INPUT_MESSAGE);
    return input;
  }

  static output(result) {
    MissionUtils.Console.print(`${OUTPUT_MESSAGE} ${result}`);
  }
}

export default IOManager;
