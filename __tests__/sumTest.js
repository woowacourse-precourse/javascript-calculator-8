import sum from "../src/sum.js";
import {
  INVALID_ARRAY_ERROR,
  EMPTY_ARRAY_ERROR,
  NON_NUMERIC_ELEMENT_ERROR,
} from "../src/constants/errorMessage.js";

describe("sum", () => {
  describe("정상 테스트", () => {
    test.each([
      ["0만 있는 배열", [0, 0, 0], 0],
      ["일반적인 양수 배열", [10, 2, 3], 15],
      ["단일 요소 배열", [10], 10],
    ])("%s %p의 숫자 합계는 %i이다.", (_, input, expected) => {
      expect(sum(input)).toBe(expected);
    });
  });

  describe("예외 테스트", () => {
    test("빈 배열을 입력한 경우 EMPTY_ARRAY_ERROR 에러를 발생시킨다.", () => {
      expect(() => sum([])).toThrow(EMPTY_ARRAY_ERROR);
    });

    describe("배열 형태가 아닌 경우", () => {
      test.each([
        ["null", null],
        ["undefined", undefined],
        ["숫자", 123],
        ["문자열", "1,2,3"],
      ])(
        "배열이 아닌 %s을 입력한 경우 INVALID_ARRAY_ERROR 에러를 발생시킨다.",
        (_, input) => {
          expect(() => sum(input)).toThrow(INVALID_ARRAY_ERROR);
        }
      );
    });

    describe("배열 요소가 숫자가 아닌 경우", () => {
      test.each([
        ["문자열 포함된 배열", [1, 2, "a"]],
        ["null 포함된 배열", [1, null, 3]],
        ["undefined 포함 포함된", [1, 2, undefined]],
      ])(
        "%s %p인 경우 NON_NUMERIC_ELEMENT_ERROR 에러를 발생시킨다.",
        (_, input) => {
          expect(() => sum(input)).toThrow(NON_NUMERIC_ELEMENT_ERROR);
        }
      );
    });
  });
});
