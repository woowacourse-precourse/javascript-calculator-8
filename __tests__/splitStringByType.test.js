import splitStringByType from "../src/splitStringByType";

describe("splitStringByType", () => {
  test("기본 구분자 사용: 1,2,3", () => {
    const [numbers, chars] = splitStringByType("1,2:3");
    expect(numbers).toEqual(["1", "2", "3"]);
    expect(chars).toEqual([",", ":"]);
  });

  test("커스텀 구분자 지정: //;|n1;2;3", () => {
    const [numbers, chars] = splitStringByType("//;|n1;2;3");
    expect(numbers).toEqual(["1", "2", "3"]);
    expect(chars).toEqual(["//;|n", ";", ";"]);
  });

  test("빈 문자열 지정: ''", () => {
    const [numbers, chars] = splitStringByType("");
    expect(numbers).toEqual([]);
    expect(chars).toEqual([]);
  });
});
