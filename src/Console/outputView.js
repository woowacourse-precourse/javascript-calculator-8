import { MissionUtils } from "@woowacourse/mission-utils";
import { ERROR_PREFIX } from "../constants/errorMessage.js";

const print = (message) => {
  MissionUtils.Console.print(message);
};

const outputView = {
  printResult: (result) => print("결과 : " + result),
  printError: (errorMessage) => print(ERROR_PREFIX + errorMessage),
};

export default outputView;
