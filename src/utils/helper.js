import { MissionUtils } from "@woowacourse/mission-utils";

export class Helper {
  /**
   * 사용자로부터 입력을 받습니다.
   * @param {string} format 입력 형식
   */
  handleInput(format) {
    return MissionUtils.Console.readLineAsync(format);
  }

  /**
   * 에러를 처리합니다.
   * @param {Error} error 에러 객체
   */
  handleError(error) {
    throw new Error(`[ERROR] ${error.message}`);
  }

  /**
   * 출력을 처리합니다.
   * @param {string} format 출력 형식
   */
  handleOutput(format) {
    MissionUtils.Console.print(format);
  }
}
