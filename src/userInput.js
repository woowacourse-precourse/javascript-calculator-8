import { Console } from "@woowacourse/mission-utils";
import { MESSAGES, VALIDATES } from "../constants/messages.js";
async function userInput() {
  const input = await Console.readLineAsync(MESSAGES.START);

  if (input.trim() === "") {
    throw new Error(VALIDATES.INPUT);
  }

  return input;
}

export default userInput;
