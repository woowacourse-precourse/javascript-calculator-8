import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";
import { Console } from "@woowacourse/mission-utils";
import {
  getUserInput,
  validateNotEmptyInput,
  isDefaultDelimiterCase,
  getCustomDelimiter,
  outputResult,
} from "../src/App.js";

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

describe("유효성 검사", () => {
  test("빈 문자열이 입력되면 에러가 발생한다", () => {
    expect(() => validateNotEmptyInput("")).toThrow(
      "[ERROR] 입력값이 비어 있습니다. 계산할 문자열을 입력해주세요."
    );
    expect(() => validateNotEmptyInput("   ")).toThrow(
      "[ERROR] 입력값이 비어 있습니다. 계산할 문자열을 입력해주세요."
    );
  });

  test("공백이 아닌 문자열이면 양 끝 공백이 제거된 값이 반환된다", () => {
    expect(validateNotEmptyInput(" hello ")).toBe("hello");
  });
});

describe("기본/커스텀 케이스 구분", () => {
  test("기본 구분자를 사용했다면 true를 반환한다.", () => {
    expect(isDefaultDelimiterCase("1:2,3")).toBe(true);
  });
  test("커스텀 구분자를 사용했다면 false를 반환한다.", () => {
    expect(isDefaultDelimiterCase("//&\n1&2&3")).toBe(false);
  });
});

describe("커스텀 구분자 추출", () => {
  test("커스텀 구분자를 올바르게 추출한다", () => {
    const input = "//;\\n1;2;3";
    const result = getCustomDelimiter(input);

    expect(result).toBe(";");
  });

  test("여러 글자로 된 구분자도 추출할 수 있다", () => {
    const input = "//~~~\\n1~~~2~~~3";
    const result = getCustomDelimiter(input);

    expect(result).toBe("~~~");
  });
});
