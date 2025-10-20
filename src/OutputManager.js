import { MissionUtils } from "@woowacourse/mission-utils";

export class OutputManager {
  static print(result) {
    MissionUtils.Console.print(`결과 : ${result}`);
  }

  static errorPrint(errMsg) {
    MissionUtils.Console.print(`${errMsg}`);
  }
}
