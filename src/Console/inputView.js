import { MissionUtils } from "@woowacourse/mission-utils";
import { INPUT_MESSAGE } from "../constants/message.js";

const inputView = {
  readUserInput: async () =>
    await MissionUtils.Console.readLineAsync(INPUT_MESSAGE),
};

export default inputView;
