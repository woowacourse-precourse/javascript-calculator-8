import { Console } from '@woowacourse/mission-utils';
import { PROMPT_MESSAGES } from '../constants';

class InputView {
  async readString() {
    const input = await Console.readLineAsync(PROMPT_MESSAGES.REQUEST_INPUT);
    return input;
  }
}

export default InputView;
