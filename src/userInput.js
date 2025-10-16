import { Console } from "@woowacourse/mission-utils";
import { MESSAGES, VALIDATES } from "./constants/messages.js";
async function userInput() {
  const input = await Console.readLineAsync(MESSAGES.START);

  // 입력받은 문자열이 빈배열이면 에러
  if (input.trim() === "") {
    throw new Error(VALIDATES.INPUT);
  }

  return input;
}

export default userInput;
