function validateDelimiters(delimiterTokens) {
  const validDelimiters = [",", ":"];
  let isValidDelimiter = true;

  for (const token of delimiterTokens) {
    if (validDelimiters.includes(token)) continue;

    if (/^\/\/.\\n$/.test(token)) {
      validDelimiters.push(token[2]);
      continue;
    }

    isValidDelimiter = false;
  }

  return isValidDelimiter;
}

export default validateDelimiters;
