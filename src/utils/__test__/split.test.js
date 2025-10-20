import { splitBySeparatrors } from "../split";

describe("splitBySeparatrors", () => {
  test(",로 분리", () => {
    expect(splitBySeparatrors("1,2,3")).toEqual(["1", "2", "3"]);
  });

  test(":로 분리", () => {
    expect(splitBySeparatrors("1:2:3")).toEqual(["1", "2", "3"]);
  });

  test("기본 구분자로 분리", () => {
    expect(splitBySeparatrors("1,2:3")).toEqual(["1", "2", "3"]);
  });

  test("문자열 끝에 구분자가 있는 경우", () => {
    expect(splitBySeparatrors("1,2,3,")).toEqual(["1", "2", "3"]);
  });

  test("공백이 포함된 입력은 오류 발생", () => {
    const errorMessage = "[ERROR] 공백은 허용되지 않습니다";
    expect(() => splitBySeparatrors("1, 2,3")).toThrow(errorMessage);
    expect(() => splitBySeparatrors(" 1,2,3")).toThrow(errorMessage);
    expect(() => splitBySeparatrors("1,2:3 ")).toThrow(errorMessage);
    expect(() => splitBySeparatrors("   ")).toThrow(errorMessage);
  });

  test("빈 문자열은 빈 배열 반환", () => {
    expect(splitBySeparatrors("")).toEqual([]);
  });

  test("아무런 입력이 없을 때 오류 발생", () => {
    expect(() => splitBySeparatrors()).toThrow("[ERROR] 입력이 없습니다");
  });
});

describe("splitBySeparatrors with custom separators", () => {
  test("기본 구분자와 커스텀 구분자 혼합 사용", () => {
    expect(splitBySeparatrors("1,2;3:4|5", [",", ";", ":", "|"])).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
    ]);
  });

  test("기본 구분자와 중복된 커스텀 구분자 혼합 사용", () => {
    expect(splitBySeparatrors("1,2:3:4|5", [",", ":", ":", "|"])).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
    ]);
  });

  test("기본 구분자와 중복된 커스텀 구분자 혼합 사용(숫자 존재)", () => {
    expect(splitBySeparatrors("3,2:3:435", [",", ":", "3", "4"])).toEqual([
      "2",
      "5",
    ]);
  });

  test("기본 구분자와 중복된 커스텀 구분자 혼합 사용(공백 존재)", () => {
    expect(splitBySeparatrors("3,2:3:4   5", [",", ":", " ", "4"])).toEqual([
      "3",
      "2",
      "3",
      "5",
    ]);
  });
});
