import { CUSTOM_DELIMITER_REGEXP } from "./constants/delimiter.js";

const parseCustomDelimiter = (inputValue) => {
  const execResult = CUSTOM_DELIMITER_REGEXP.exec(inputValue);

  if (!execResult) return false;

  const customDelimiter = execResult[1];
  return customDelimiter;
};

export default parseCustomDelimiter;
