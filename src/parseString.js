import extractCustomDelimiter from "./customDelimiter.js";
import { DEFAULT_DELIMITER_REGEXP } from "./constants/delimiter.js";

const parseString = (inputString) => {
  let delimiter = DEFAULT_DELIMITER_REGEXP;
  let contentString = inputString;

  const extractionCustomDelimiter = extractCustomDelimiter(inputString);
  if (extractionCustomDelimiter) {
    ({ customDelimiter: delimiter, contentString } = extractionCustomDelimiter);
  }

  return contentString.split(delimiter);
};

export default parseString;
