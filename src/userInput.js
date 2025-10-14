import { Console } from "@woowacourse/mission-utils";
import { MESSAGES, VALIDATES } from "../constants/messages.js";
async function userInput() {
  const input = await Console.readLineAsync(MESSAGES.START);

  if (input.trim() === "") {
    return 0;
  }

  return input;
}

export default userInput;
