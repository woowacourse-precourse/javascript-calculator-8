import { Console } from "@woowacourse/mission-utils";

export async function readInputString() {
  const inputString = await Console.readLineAsync(
    "덧셈할 문자열을 입력해주세요.\n"
  );
  return inputString;
}
