export const extractMatchValues = (string, pattern) => {
  const match = string.match(pattern);

  if (!match) return null;

  return { separator: match[1], matchIndex: match.index };
};

export const removeCustomSeparator = (string, pattern) =>
  string.replace(pattern, '');
