function validateCustomDelimiter(chars) {
  const validDelimiters = [",", ":"];
  let isValidCustomDelimiter = true;

  for (const char of chars) {
    if (validDelimiters.includes(char)) continue;

    if (/^\/\/.\|n$/.test(char)) {
      validDelimiters.push(char[2]);
      continue;
    }

    isValidCustomDelimiter = false;
  }

  return isValidCustomDelimiter;
}

export default validateCustomDelimiter;
