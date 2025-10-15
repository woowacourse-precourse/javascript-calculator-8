import { MissionUtils } from "@woowacourse/mission-utils";

const readUserInput = async () => {
  const input = await MissionUtils.Console.readLineAsync(
    "덧셈할 문자열을 입력해주세요.\n"
  );

  return input;
};

export default readUserInput;
