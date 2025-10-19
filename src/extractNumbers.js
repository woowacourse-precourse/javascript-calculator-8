import parseString from "./parseString.js";
import validateStringInput from "./validators/validateStringInput.js";
import validateArray from "./validators/validateArray.js";
import {
  NON_NUMERIC_ERROR,
  NEGATIVE_NUMBER_ERROR,
} from "./constants/errorMessage.js";

const validateParsedStringArray = (parsedStringArray) => {
  // 숫자로 변환할 수 없는 문자가 있는 지 검증
  const hasNonNumeric = parsedStringArray.some((char) =>
    Number.isNaN(Number(char))
  );
  if (hasNonNumeric) throw new Error(NON_NUMERIC_ERROR);

  // 음수가 포함되어있는 지 검증
  const isNegativeNumber = parsedStringArray.some((char) => Number(char) < 0);
  if (isNegativeNumber) throw new Error(NEGATIVE_NUMBER_ERROR);
};

const extractNumbers = (inputString) => {
  validateStringInput(inputString);

  // 구분자를 기준으로 분리된 문자열 배열
  const parsedStringArray = parseString(inputString);
  validateArray(parsedStringArray);
  validateParsedStringArray(parsedStringArray);

  return parsedStringArray.map(Number);
};

export default extractNumbers;
