function validateDelimiters(chars) {
  const validDelimiters = [",", ":"];
  let isValidDelimiter = true;

  for (const char of chars) {
    if (validDelimiters.includes(char)) continue;

    if (/^\/\/.\\n$/.test(char)) {
      validDelimiters.push(char[2]);
      continue;
    }

    isValidDelimiter = false;
  }

  return isValidDelimiter;
}

export default validateDelimiters;
