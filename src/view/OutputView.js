import { Console } from "@woowacourse/mission-utils";
import { OUTPUT_MESSAGE } from "../constant.js";

export default class OutputView {
  static result(res) {
    Console.print(OUTPUT_MESSAGE.OUTPUT + res);
  }
}
