import parseString from "./parseString.js";

const validateNumbers = (parsedStringArray) => {
  const hasNonNumeric = parsedStringArray.some((char) =>
    Number.isNaN(Number(char))
  );
  if (hasNonNumeric)
    throw new Error("[ERROR] 숫자로 변환할 수 없는 문자가 있습니다.");

  const isNegativeNumber = parsedStringArray.some((char) => Number(char) < 0);
  if (isNegativeNumber) throw new Error("[ERROR] 음수는 허용하지 않습니다.");
};

const extractNumber = (inputString) => {
  const parsedStringArray = parseString(inputString);
  validateNumbers(parsedStringArray);

  return parsedStringArray.map(Number);
};

export default extractNumber;
