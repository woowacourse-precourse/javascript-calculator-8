import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";
import { Console } from "@woowacourse/mission-utils";
import {
  getUserInput,
  validateNotEmptyInput,
  validateDefaultDelimiter,
  validateCustomDelimiter,
  sumNumbers,
  outputResult,
  extractDelimiterAndNumbers,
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

describe("validateNotEmptyInput", () => {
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

describe("validateDefaultDelimiter", () => {
  test("숫자, -, :, , , 공백만 포함된 문자열은 통과한다", () => {
    expect(() => validateDefaultDelimiter("1,2:3")).not.toThrow();
    expect(() => validateDefaultDelimiter("1 - 2 , 3 : 4")).not.toThrow();
    expect(() => validateDefaultDelimiter("123")).not.toThrow();
  });

  test("허용되지 않은 문자가 포함되어 있으면 에러를 던진다", () => {
    expect(() => validateDefaultDelimiter("1a,2:3")).toThrow(
      "[ERROR] 잘못된 구분자 형식입니다."
    );
    expect(() => validateDefaultDelimiter("1@2#3")).toThrow(
      "[ERROR] 잘못된 구분자 형식입니다."
    );
    expect(() => validateDefaultDelimiter("1/2")).toThrow(
      "[ERROR] 잘못된 구분자 형식입니다."
    );
  });
});

describe("validateCustomDelimiter", () => {
  test("정상적인 커스텀 구분자 형식은 통과한다 (한 글자)", () => {
    const input = "//;\\n1;2;3";
    expect(() => validateCustomDelimiter(input)).not.toThrow();
  });

  test("정상적인 커스텀 구분자 형식은 통과한다 (여러 글자)", () => {
    const input = "//~~~\\n1~~~2~~~3";
    expect(() => validateCustomDelimiter(input)).not.toThrow();
  });

  test("숫자 하나만 있어도 통과한다", () => {
    const input = "//;\\n1";
    expect(() => validateCustomDelimiter(input)).not.toThrow();
  });

  test("구분자 이후에 \\n(백슬래시+n) 이 없으면 에러 발생", () => {
    const input = "//;1;2;3"; // \n 누락
    expect(() => validateCustomDelimiter(input)).toThrow(
      "[ERROR] 잘못된 커스텀 구분자 형식입니다."
    );
  });

  test("구분자가 포함되지 않은 경우 에러 발생", () => {
    const input = "//\\n1,2,3"; // delimiter 없음
    expect(() => validateCustomDelimiter(input)).toThrow(
      "[ERROR] 잘못된 커스텀 구분자 형식입니다."
    );
  });

  test("숫자 외의 문자가 포함되면 에러 발생", () => {
    const input = "//;\\n1;a;3";
    expect(() => validateCustomDelimiter(input)).toThrow(
      "[ERROR] 잘못된 커스텀 구분자 형식입니다."
    );
  });

  test("숫자 사이에 구분자가 다르면 에러 발생", () => {
    const input = "//;\\n1;2,3"; // , 혼용됨
    expect(() => validateCustomDelimiter(input)).toThrow(
      "[ERROR] 잘못된 커스텀 구분자 형식입니다."
    );
  });
});

describe("extractDelimiterAndNumbers", () => {
  test("기본 구분자일 경우 , 와 : 를 반환한다", () => {
    const input = "1,2:3";
    const result = extractDelimiterAndNumbers(input);

    expect(result.delimiters).toEqual([":", ","]);
    expect(result.numbers).toBe("1,2:3");
  });

  test("커스텀 구분자를 한 글자로 추출할 수 있다", () => {
    const input = "//;\\n1;2;3";
    const result = extractDelimiterAndNumbers(input);

    expect(result.delimiters).toEqual([";"]);
    expect(result.numbers).toBe("1;2;3");
  });

  test("여러 글자로 된 구분자도 추출할 수 있다", () => {
    const input = "//~~~\\n1~~~2~~~3";
    const result = extractDelimiterAndNumbers(input);

    expect(result.delimiters).toEqual(["~~~"]);
    expect(result.numbers).toBe("1~~~2~~~3");
  });
});

describe("합 계산", () => {
  test("숫자 배열의 합을 계산한다.", () => {
    const numbers = [1, 2, 3, 4];
    const result = sumNumbers(numbers);

    expect(result).toBe(10);
  });

  test("문자열로 된 숫자 배열의 합을 계산한다.", () => {
    const numbers = ["1", "2", "3"];
    const result = sumNumbers(numbers);

    expect(result).toBe(6);
  });

  test("숫자와 문자열이 섞인 배열의 합을 계산한다.", () => {
    const numbers = [1, "2", 3];
    const result = sumNumbers(numbers);

    expect(result).toBe(6);
  });
});
