import { MissionUtils } from "@woowacourse/mission-utils";
import { INPUT_MESSAGE } from "../constants/message.js";

const readUserInput = async () => {
  const input = await MissionUtils.Console.readLineAsync(INPUT_MESSAGE);

  return input;
};

export default readUserInput;
