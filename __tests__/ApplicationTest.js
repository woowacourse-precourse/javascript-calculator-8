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

const runSuccessTest = async (input, expectedResult) => {
  mockQuestions([input]);
  const logSpy = getLogSpy();
  const app = new App();

  await app.run();

  expect(logSpy).toHaveBeenCalledWith(
    expect.stringContaining(`결과 : ${expectedResult}`)
  );
};

const runErrorTest = async (input) => {
  mockQuestions([input]);
  const app = new App();

  await expect(app.run()).rejects.toThrow("[ERROR]");
};

describe("문자열 계산기", () => {
  describe("기본 구분자 테스트", () => {
    test("쉼표 구분자", async () => {
      await runSuccessTest("1,2,3", 6);
    });

    test("콜론 구분자", async () => {
      await runSuccessTest("1:2:3", 6);
    });

    test("쉼표, 콜론 혼합 구분자", async () => {
      await runSuccessTest("1,2:3", 6);
    });

    test("빈 문자열", async () => {
      await runSuccessTest("", 0);
    });

    test("단일 숫자 입력", async () => {
      await runSuccessTest("4", 4);
    });
  });

  describe("커스텀 구분자 테스트", () => {
    test("커스텀 구분자", async () => {
      await runSuccessTest("//;\\n1;2;3", 6);
    });

    test("커스텀 구분자, 단일 숫자", async () => {
      await runSuccessTest("//;\\n1", 1);
    });

    test("커스텀 구분자, 기본 구분자 혼합", async () => {
      await runSuccessTest("//;\\n1;2,3:4", 10);
    });

    test("커스텀 구분자 형식 오류 (\\n 누락)", async () => {
      await runErrorTest("//;1;2;3");
    });

    test("빈 커스텀 구분자", async () => {
      await runErrorTest("//\\n1,2,3");
    });
  });

  describe("숫자 검증 테스트", () => {
    test("음수 입력", async () => {
      await runErrorTest("-1,2,3");
    });

    test("0 입력", async () => {
      await runErrorTest("0,1,2");
    });

    test("숫자가 아닌 문자", async () => {
      await runErrorTest("1,a,3");
    });

    test("공백 포함 입력", async () => {
      await runErrorTest("1, 2,3");
    });
  });

  describe("형식 검증 테스트", () => {
    test("구분자로 시작 - 쉼표", async () => {
      await runErrorTest(",1,2,3");
    });

    test("구분자로 시작 - 콜론", async () => {
      await runErrorTest(":1:2:3");
    });

    test("구분자로 끝남 - 쉼표", async () => {
      await runErrorTest("1,2,3,");
    });

    test("구분자로 끝남 - 콜론", async () => {
      await runErrorTest("1:2:3:");
    });

    test("연속된 구분자", async () => {
      await runErrorTest("1,,2,3");
    });

    test("연속된 구분자 - 혼합", async () => {
      await runErrorTest("1,:2:3");
    });
  });

  describe("입력값 검증 테스트", () => {
    test("null 입력", async () => {
      await runErrorTest(null);
    });

    test("undefined 입력", async () => {
      await runErrorTest(undefined);
    });
  });

  describe("나머지 경우", () => {
    test("큰 숫자들의 합산", async () => {
      await runSuccessTest("100,200,300", 600);
    });

    test("많은 숫자들의 합산", async () => {
      await runSuccessTest("1,2,3,4,5,6,7,8,9,10", 55);
    });

    test("커스텀 구분자로 많은 숫자 합산", async () => {
      await runSuccessTest("//;\\n1;2;3;4;5", 15);
    });
  });
});
