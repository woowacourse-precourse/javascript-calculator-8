import addNumbers from "../src/addNumbers.js";

describe("addNumbers", () => {
  test("받은 숫자 배열의 값을 모두 더한 결과값을 반환", () => {
    const result = addNumbers(["1", "2", "3"]);
    expect(result).toBe(6);
  });
});
