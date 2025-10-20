import { sumTokens } from "../sum";

describe("sumTokens", () => {
  test("모든 값이 숫자면 합계를 반환", () => {
    expect(sumTokens(["1", "2", "3"])).toBe(6);
  });

  test("빈 배열은 0을 반환", () => {
    expect(sumTokens([])).toBe(0);
  });

  test("숫자가 아닌 값이 포함되면 오류 발생", () => {
    expect(() => sumTokens(["1", "a", "3"])).toThrow("[ERROR] 숫자가 아닙니다");
    expect(() => sumTokens(["1", "", "3"])).toThrow("[ERROR] 숫자가 아닙니다");
  });

  test("입력이 배열이 아니면 오류 발생", () => {
    expect(() => sumTokens("1,2,3")).toThrow(
      "[ERROR] 입력이 배열 형태가 아닙니다"
    );
  });

  test("음수가 포함되면 [ERROR] 수는 양수만 허용됩니다 오류를 throw", () => {
    expect(() => sumTokens(["1", "-2", "3"])).toThrow(
      "[ERROR] 수는 양수만 허용됩니다"
    );
  });
});
