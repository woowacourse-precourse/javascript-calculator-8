function splitStringByType(inputString) {
  if (!inputString) return [[], []];

  const numberTokens = inputString.match(/[0-9]+/g);
  const delimiterTokens = inputString.match(/[^0-9]+/g);

  return [numberTokens, delimiterTokens];
}

export default splitStringByType;
