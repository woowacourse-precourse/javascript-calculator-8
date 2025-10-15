import { MissionUtils } from "@woowacourse/mission-utils";
import { INPUT_MESSAGE } from "../constants/message";

const readUserInput = async () => {
  const input = await MissionUtils.Console.readLineAsync(INPUT_MESSAGE);

  return input;
};

export default readUserInput;
