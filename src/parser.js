function extractCustomDelimiter(header) {
  const matched = header.match(/^\/\/(.)\n/);
  return matched[1];
}
