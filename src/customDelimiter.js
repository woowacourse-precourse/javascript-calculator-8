const parseCustomDelimiter = (inputValue) => {
  const customDelimiterRegexp = /^\/\/(.*)\\n/gm;
  const matchedResult = customDelimiterRegexp.exec(inputValue);

  if (!matchedResult) return false;

  const customDelimiter = matchedResult[1];
  return customDelimiter;
};

export default parseCustomDelimiter;
