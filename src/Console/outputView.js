import { MissionUtils } from "@woowacourse/mission-utils";
import { ERROR_PREFIX } from "../constants/errorMessage.js";
import { RESULT_MESSAGE } from "../constants/message.js";

const print = (message) => {
  MissionUtils.Console.print(message);
};

const outputView = {
  printResult: (result) => print(RESULT_MESSAGE + result),
  printError: (errorMessage) => print(ERROR_PREFIX + errorMessage),
};

export default outputView;
