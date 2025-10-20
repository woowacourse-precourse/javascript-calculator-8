test("문자열 계산기", () => {});

import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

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

describe('문자열 계산기', () => {
  test('문자열을 입력하지 않으면 0 으로 나온다: [""]', async () => {
    const inputs = [""];
    mockQuestions(inputs);
    const logSpy = getLogSpy();
    const outputs = ['결과 : 0'];
    const app = new App();
    await app.run();
    outputs.forEach((output) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(output));
    });
  });

  test('입력된 값이 쉼표 인 경우 구분한다: ["1,2"]', async () => {
    const inputs = ["1,2"];
    mockQuestions(inputs);
    const logSpy = getLogSpy();
    const outputs = ['결과 : 3'];
    const app = new App();
    await app.run();
    outputs.forEach((output) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(output));
    });
  });

  test('입력된 값이 쉼표 인 경우 구분한다: ["1,2,3"]', async () => {
    const inputs = ["1,2,3"];
    mockQuestions(inputs);
    const logSpy = getLogSpy();
    const outputs = ['결과 : 6'];
    const app = new App();
    await app.run();
    outputs.forEach((output) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(output));
    });
  });

  test('입력된 값이 콜론인 경우 구분한다: ["1:2:3"]', async () => {
    const inputs = ["1:2:3"];
    mockQuestions(inputs);
    const logSpy = getLogSpy();
    const outputs = ['결과 : 6'];
    const app = new App();
    await app.run();
    outputs.forEach((output) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(output));
    });
  });

  test('입력사이에 구분자로 쉼표 와 콜론이 혼용되는 경우 처리한다: ["1:2,3"]', async () => {
    const inputs = ["1:2,3"];
    mockQuestions(inputs);
    const logSpy = getLogSpy();
    const outputs = ['결과 : 6'];
    const app = new App();
    await app.run();
    outputs.forEach((output) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(output));
    });
  });

  test('연속 숫자인 경우 합쳐서 숫자로 처리한다: ["11,2"]', async () => {
    const inputs = ["11,2"];
    mockQuestions(inputs);
    const logSpy = getLogSpy();
    const outputs = ["결과 : 13"];
    const app = new App();
    await app.run();
    outputs.forEach((output) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(output));
    });
  });

  test('구분자가 아닌 문자가 들어간 경우 error을 throw 한다: ["1,a"]', async () => {
    const inputs = ["1,a"];
    mockQuestions(inputs);
    const app = new App();

    await expect(app.run()).rejects.toThrow("[ERROR]");
  });

  test('커스텀 구분자 사용: ["//;\\n1"]', async () => {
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

  test('커스텀 구분자 사용: ["//;\\n1//a\\n2"]', async () => {
    const inputs = ["//;\\n1//;\\n2"];
    mockQuestions(inputs);
    const logSpy = getLogSpy();
    const outputs = ["결과 : 3"];
    const app = new App();
    await app.run();
    outputs.forEach((output) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(output));
    });
  });

  test('커스텀 구분자 사용: ["//;\\n1,a"]', async () => {
    const inputs = ["//;\\n1,a"];
    mockQuestions(inputs);
    const logSpy = getLogSpy();
    const outputs = ["결과 : 1"];
    const app = new App();
    await expect(app.run()).rejects.toThrow("[ERROR]");
  });

  test('예외 테스트: ["-1,2,3"]', async () => {
    const inputs = ["-1,2,3"];
    mockQuestions(inputs);
    const app = new App();
    await expect(app.run()).rejects.toThrow("[ERROR]");
  });
});