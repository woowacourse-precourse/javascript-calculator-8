import extractCustomDelimiter from "./customDelimiter.js";
import { DEFAULT_DELIMITER_REGEXP } from "./constants/delimiter.js";
import validateStringInput from "./validators/validateStringInput.js";

const parseString = (inputString) => {
  validateStringInput(inputString);

  // 기본 구분자
  let delimiter = DEFAULT_DELIMITER_REGEXP;
  let contentString = inputString;

  // 커스텀 구분자
  const extractionCustomDelimiter = extractCustomDelimiter(inputString);
  if (extractionCustomDelimiter) {
    ({ customDelimiter: delimiter, contentString } = extractionCustomDelimiter);
  }

  return contentString.split(delimiter);
};

export default parseString;
