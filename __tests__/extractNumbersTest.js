import extractNumbers from "../src/extractNumbers.js";
import {
  NON_NUMERIC_ERROR,
  NEGATIVE_NUMBER_ERROR,
  NOT_STRING_ERROR,
} from "../src/constants/errorMessage.js";

describe("extractNumber", () => {
  describe("정상 테스트", () => {
    test.each([
      ["빈 문자열로 구성된", "", [0]],
      ["기본 구분자로만 구성된", ":,", [0, 0, 0]],
      ["숫자만 있는", "123", [123]],
      ["구분자와 문자의 비율(1:2)이 불일치하는", "1,2:3,", [1, 2, 3, 0]],
      ["기본 구분자로만 이루어진", "1,2:3", [1, 2, 3]],
      ["공백이 포함된", "1: 2,3", [1, 2, 3]],
      ["앞뒤 및 중간에 공백이 포함된", "  1: 2, 3 ", [1, 2, 3]],
      ["커스텀 구분자 (빈 문자열)가 포함된", "//\\n123", [1, 2, 3]],
      ["커스텀 구분자 (단일 문자)가 포함된", "//:\\n1:2:3", [1, 2, 3]],
      ["커스텀 구분자 (다중 문자)가 포함된", "//^^\\n1^^23", [1, 23]],
      ["커스텀 구분자 (숫자가 포함된)", "//4\\n14243", [1, 2, 3]],
      ["커스텀 구분자 (다중 숫자)가 포함된", "//89\\n189243", [1, 243]],
      ["커스텀 구분자가 정의되었으나 구분할 문자열이 없는", "//1,2:3\\n", [0]],
      ["커스텀 구분자 (특수 문자 및 공백)", "// - \\n1 - 2 - 3", [1, 2, 3]],
    ])(
      "%s %s 문자열에서 구분자를 기준으로 숫자를 추출하면 %s를 반환한다.",
      (_, input, expected) => {
        expect(extractNumbers(input)).toEqual(expected);
      }
    );
  });

  describe("숫자 변환 불가 예외 테스트", () => {
    test.each([
      ["기본 구분자 내 문자가 포함된 경우", "1,2:C"],
      ["기본 구분자 없이 공백으로 숫자가 분리된 경우", "1 2,3"],
      ["커스텀 구분자 사용 시 숫자 외 문자가 포함된 경우", "//P\\n1,2P3"],
      ["커스텀 구분자 정의 이전에 문자가 포함된 경우", "1,B//3\n"],
      [
        "커스텀 구분자 정의 포맷이 올바르지 않은 경우 (개행 문자 없음)",
        "//1,2:3",
      ],
    ])(
      "%s의 %s 문자열에서 숫자를 추출하면 NON_NUMERIC_ERROR 예외를 발생시킨다.",
      (_, input) => {
        expect(() => extractNumbers(input)).toThrow(NON_NUMERIC_ERROR);
      }
    );
  });

  describe("양수가 아닌 예외 테스트", () => {
    test.each([
      ["기본 구분자를 사용하며 음수가 포함된 경우", "1,2:-3"],
      ["커스텀 구분자를 사용하며 여러 음수가 포함된 경우", "//??\\n1??-5??-3"],
    ])(
      "%s의 %s 문자열에서 숫자를 추출하면 NEGATIVE_NUMBER_ERROR 예외를 발생시킨다.",
      (_, input) => {
        expect(() => extractNumbers(input)).toThrow(NEGATIVE_NUMBER_ERROR);
      }
    );
  });

  describe("잘못된 입력 처리", () => {
    test.each([
      ["숫자", 123],
      ["배열", [1, 2, 3]],
      ["true", true],
      ["false", false],
      ["객체", { name: "HareuBang" }],
    ])(
      "문자열이 아닌 %s가 주어지면 NOT_STRING_ERROR 예외를 발생시킨다.",
      (_, input) => {
        expect(() => extractNumbers(input)).toThrow(NOT_STRING_ERROR);
      }
    );
  });
});
