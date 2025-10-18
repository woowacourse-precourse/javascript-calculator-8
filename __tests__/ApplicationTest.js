import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";
import { Console } from "@woowacourse/mission-utils";
import { getUserInput, outputResult } from "../src/App.js";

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

    await expect(app.run()).rejects.toThrow("[ERROR]");
  });
});

describe("입출력", () => {
  test("입력 테스트", async () => {
    const spy = jest
      .spyOn(MissionUtils.Console, "readLineAsync")
      .mockResolvedValue("100");

    const value = await getUserInput("값 입력: ");

    expect(spy).toHaveBeenCalledWith("값 입력: ");
    expect(value).toBe("100");
  });

  test("출력 테스트", async () => {
    const printSpy = jest.spyOn(Console, "print").mockImplementation(() => {});
    const result = 100;

    outputResult(result);

    expect(printSpy).toHaveBeenCalledWith("결과 : 100");
  });
});
