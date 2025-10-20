import { Console } from "@woowacourse/mission-utils";
import { INPUT_MESSAGE } from "../constant.js";

export default class InputView {
  static async read() {
    return await Console.readLineAsync(INPUT_MESSAGE.INPUT);
  }
}
