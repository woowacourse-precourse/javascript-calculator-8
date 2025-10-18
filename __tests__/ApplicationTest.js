import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";
import { Console } from "@woowacourse/mission-utils";
import {
  getUserInput,
  validateNotEmptyInput,
  isDefaultDelimiterCase,
  getCustomDelimiter,
  validateDefaultDelimiter,
  validateCustomDelimiter,
  parseNumbers,
  validatePositiveNumbers,
  sumNumbers,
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

  test.each([
    "1,2,3",
    "1:2:3",
    "1,2:3", // 섞여도 허용 (정규식 [,:])
    "123", // 구분자 없이 숫자만
  ])("유효한 기본 구분자 입력: %s", (input) => {
    expect(() => validateDefaultDelimiter(input)).not.toThrow();
  });

  test.each([
    "1;2,3", // 세미콜론 포함
    "a1,2,3", // 문자 포함
  ])("유효하지 않은 기본 구분자 입력: %s", (input) => {
    expect(() => validateDefaultDelimiter(input)).toThrow(
      "[ERROR] 유효하지 않은 문자가 포함되어 있습니다."
    );
  });

  test.each(["//;\\n1;2;3", "//~~~\\n1~~~2~~~3"])(
    "유효한 커스텀 구분자(%s) 입력을 통과한다",
    (input) => {
      expect(() => validateCustomDelimiter(input)).not.toThrow();
    }
  );

  test.each([
    "//;\\n1,2,3", // 다른 구분자 사용
    "//***\\n1**2***3", // 패턴 불일치
    "1;2;3", // 커스텀 선언 없음
    "//;1;2;3", // "\\n" 누락
    "//;\\n1;2;3;", // 끝에 구분자만 (숫자 아님)
  ])("유효하지 않은 커스텀 구분자(%s) 입력: %s", (input) => {
    expect(() => validateCustomDelimiter(input)).toThrow(
      "[ERROR] 유효하지 않은 문자가 포함되어 있습니다."
    );
  });

  test("모든 숫자가 양수라면 에러를 던지지 않는다.", () => {
    const numbers = [1, 2, 3, 10];

    expect(() => validatePositiveNumbers(numbers)).not.toThrow();
  });

  test("0이 포함되어 있으면 에러를 던진다.", () => {
    const numbers = [1, 0, 2];

    expect(() => validatePositiveNumbers(numbers)).toThrow(
      "[ERROR] 유효하지 않은 숫자가 포함되어 있습니다. 양수를 입력해주세요."
    );
  });
});

describe("기본/커스텀 케이스 구분", () => {
  test("기본 구분자를 사용했다면 true를 반환 : 1:2,3", () => {
    expect(isDefaultDelimiterCase("1:2,3")).toBe(true);
  });
  test("기본 구분자를 사용했다면 true를 반환 : 1,2,3", () => {
    expect(isDefaultDelimiterCase("1,2,3")).toBe(true);
  });
  test("기본 구분자를 사용했다면 true를 반환 : 1:2:3", () => {
    expect(isDefaultDelimiterCase("1:2:3")).toBe(true);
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

describe("계산할 숫자 배열 추출", () => {
  test("구분자로 문자열을 나누어 배열로 반환", () => {
    const delimiter = ",";
    const input = "1,2,3";
    const result = parseNumbers(delimiter, input);

    expect(result).toEqual(["1", "2", "3"]);
  });

  test("여러 글자의 구분자로도 문자열을 나눌 수 있음", () => {
    const delimiter = "***";
    const input = "1***2***3";
    const result = parseNumbers(delimiter, input);

    expect(result).toEqual(["1", "2", "3"]);
  });

  test("구분자가 입력 문자열에 없으면 전체 문자열을 배열로 반환", () => {
    const delimiter = ",";
    const input = "123";
    const result = parseNumbers(delimiter, input);

    expect(result).toEqual(["123"]);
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
