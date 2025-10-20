import { Console } from '@woowacourse/mission-utils';

class InputView {
  async readInput(query) {
    try {
      const input = await Console.readLineAsync(query);
      return input.trim();
    } catch (error) {
      Console.print('[ERROR] 입력을 읽는 중 문제가 발생했습니다.');
      throw error;
    }
  }
}

export default InputView;
