import { extractDelimiters } from "../extract";

describe("extractDelimiters", () => {
  test("구분자 1개 추출", () => {
    const result = extractDelimiters("//;\\n1;2;3");
    expect(result.delimiters).toEqual([";"]);
    expect(result.body).toBe("1;2;3");
  });

  test("구분자 여러 개 추출", () => {
    const result = extractDelimiters("//;\\n//:\\n1;2:3");
    expect(result.delimiters).toEqual([";", ":"]);
    expect(result.body).toBe("1;2:3");
  });

  test("구분자가 없는 경우 기본 문자열 그대로 반환", () => {
    const result = extractDelimiters("1,2:3");
    expect(result.delimiters).toEqual([]);
    expect(result.body).toBe("1,2:3");
  });

  //구분자는 한 문자만 와야 함
  test("두 글자 이상 구분자는 오류 발생", () => {
    expect(() => extractDelimiters("//;;\\n1;2;3")).toThrow(
      "[ERROR] 잘못된 구분자 형식입니다"
    );
    expect(() => extractDelimiters("//ab\\n1a2b3")).toThrow(
      "[ERROR] 잘못된 구분자 형식입니다"
    );
  });

  test("형식이 잘못된 경우 오류 발생", () => {
    // 줄바꿈(\n)이 빠졌거나 잘못된 위치에 있는 경우
    expect(() => extractDelimiters("//;1;2;3")).toThrow(
      "[ERROR] 잘못된 구분자 형식입니다"
    );
    expect(() => extractDelimiters("//;\\n//:1;2:3")).toThrow(
      "[ERROR] 잘못된 구분자 형식입니다"
    );
    // 구분자 선언 형식 내부에 구분자 선언이 또 있는 경우
    expect(() => extractDelimiters("//;//:\\n\\n1;2:3")).toThrow(
      "[ERROR] 잘못된 구분자 형식입니다"
    );
  });

  test("빈 문자열 입력 시 빈 결과 반환", () => {
    const result = extractDelimiters("");
    expect(result.delimiters).toEqual([]);
    expect(result.body).toBe("");
  });
});
