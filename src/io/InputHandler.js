import { Console } from "@woowacourse/mission-utils";

export async function readInput() {
  Console.print("덧셈할 문자열을 입력해 주세요.");
  const input = await Console.readLineAsync("");
  return input;
}
export function printResult(result) {
  Console.print(`결과 : ${result}`);
}
export function printError(message) {
  Console.print(message);
}
