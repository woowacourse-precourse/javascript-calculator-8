import { CUSTOM_DELIMITER_REGEXP } from "./constants/delimiter.js";

const parseCustomDelimiter = (inputValue) => {
  const matchedResult = CUSTOM_DELIMITER_REGEXP.exec(inputValue);

  if (!matchedResult) return false;

  const customDelimiter = matchedResult[1];
  return customDelimiter;
};

export default parseCustomDelimiter;
