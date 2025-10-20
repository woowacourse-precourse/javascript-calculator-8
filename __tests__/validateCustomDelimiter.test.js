import validateCustomDelimiter from "../src/validateCustomDelimiter.js";

describe("validateCustomDelimiter", () => {
  test("기본 구분자만 사용 시 true", () => {
    const isValidCustomDelimiter = validateCustomDelimiter([",", ":", ":"]);
    expect(isValidCustomDelimiter).toBe(true);
  });

  test("커스텀 구분자 지정 후 사용 시 true", () => {
    const isValidCustomDelimiter = validateCustomDelimiter([
      "//;\\n",
      ";",
      ":",
    ]);
    expect(isValidCustomDelimiter).toBe(true);
  });

  test("커스텀 구분자 지정하지 않고, 다른 구분자 사용 시 false", () => {
    const isValidCustomDelimiter = validateCustomDelimiter([".", ";", ":"]);
    expect(isValidCustomDelimiter).toBe(false);
  });

  test("커스텀 구분자 지정 형식이 잘못될 경우 false", () => {
    const isValidCustomDelimiter = validateCustomDelimiter(["/;\\n", ";", ":"]);
    expect(isValidCustomDelimiter).toBe(false);
  });

  test("커스텀 구분자 지정 전에 사용할 경우 fasle", () => {
    const isValidCustomDelimiter = validateCustomDelimiter([
      ";",
      "//;\\n",
      ":",
    ]);
    expect(isValidCustomDelimiter).toBe(false);
  });
});
