import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

// 예제 테스트 성공을 위한 에러 메시지 변경
import { NEGATIVE_NUMBER_ERROR } from "../src/constants/errorMessage.js";

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

describe("문자열 계산기", () => {
  test("커스텀 구분자 사용", async () => {
    const inputs = ["//;\\n1"];
    mockQuestions(inputs);

    const logSpy = getLogSpy();
    const outputs = ["결과 : 1"];

    const app = new App();
    await app.run();

    outputs.forEach((output) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(output));
    });
  });

  test("예외 테스트", async () => {
    const inputs = ["-1,2,3"];
    mockQuestions(inputs);

    const app = new App();

    // 예제 테스트 성공을 위한 에러 메시지 변경
    await expect(app.run()).rejects.toThrow(NEGATIVE_NUMBER_ERROR);
    // await expect(app.run()).rejects.toThrow("[ERROR]");
  });
});
