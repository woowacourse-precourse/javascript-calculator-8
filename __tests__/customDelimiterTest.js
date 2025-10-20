import extractCustomDelimiter from "../src/customDelimiter.js";
import { NOT_STRING_ERROR } from "../src/constants/errorMessage.js";

describe("커스텀 구별자 식별 extractCustomDelimiter", () => {
  describe("정상 동작", () => {
    test.each([
      ["기본 구분자가 ,(쉼표)가 포함된", "//,\\n1,2,3", ",", "1,2,3"],
      ["기본 구분자가 ;(콜론)이 포함된", "//;\\n1;2;3", ";", "1;2;3"],
      ["숫자가 포함된", "//4\\n14243", "4", "14243"],
      ["여러 숫자로 구성된", "//89\\n1892893", "89", "1892893"],
      ["여러 문자로 구성된", "//?^^?\\n1?^^?23", "?^^?", "1?^^?23"],
      ["빈 문자열로 구성된", "//\\n1;2;3", "", "1;2;3"],
      ["공백이 포함된", "//  \\n1;2;3", "  ", "1;2;3"],
      [
        "공백과 문자의 조합으로 구성된",
        "// - \\n1 - 2 - 3",
        " - ",
        "1 - 2 - 3",
      ],
    ])(
      "%s 문자열(%s)의 커스텀 구분자는 '%s'이고 계산할 문자열은 '%s'이다.",
      (_, input, customDelimiter, contentString) => {
        expect(extractCustomDelimiter(input)).toEqual({
          customDelimiter,
          contentString,
        });
      }
    );
  });

  describe("예외 동작", () => {
    test.each([
      ["커스텀 구분자가 없는", "1,2,3"],
      ["//로 시작하지 않는", "?\\n1?2?3"],
      ["\\n로 끝나지 않는", "//:1:2:3"],
      ["잘못된 //로 시작하는", "\\\\?\\n1?2?3"],
      ["잘못된 \\n로 끝나는", "//:/n1:2:3"],
    ])(
      "%s 문자열(%s)은 커스텀 구분자가 아니므로 false를 반환한다.",
      (_, input) => {
        expect(extractCustomDelimiter(input)).toEqual(false);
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
        expect(() => extractCustomDelimiter(input)).toThrow(NOT_STRING_ERROR);
      }
    );
  });
});
