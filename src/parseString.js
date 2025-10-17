import extractCustomDelimiter from "./customDelimiter.js";

const parseString = (inputString) => {
  let delimiter = /,|:/;
  let contentString = inputString;

  const extractionCustomDelimiter = extractCustomDelimiter(inputString);
  if (extractionCustomDelimiter) {
    ({ customDelimiter: delimiter, contentString } = extractionCustomDelimiter);
  }

  return contentString.split(delimiter);
};

export default parseString;
