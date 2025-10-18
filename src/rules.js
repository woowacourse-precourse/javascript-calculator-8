export const defaultNumberPolicy = Object.freeze({
  allowFloat: true,
  allowNegative: false,
  numberRegex: /^[+]?\d+(?:\.\d+)?$/,
});

export const defaultLexingRule = Object.freeze({
  sumDelimiters: [',', ':'],
  opDelimitersBase: {'+': [], '-': [], '*': [], '/': []},
  customHeaderPattern: /^\/\/(.*?)\n/,
  whitespaceRegex: /\s+/,
  forbiddenDelimiterChars: ['.'],
});
