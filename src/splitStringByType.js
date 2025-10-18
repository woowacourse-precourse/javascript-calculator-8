function splitStringByType(inputString) {
  if (!inputString) return [[], []];

  const numbers = inputString.match(/[0-9]+/g);
  const chars = inputString.match(/[^0-9]+/g);

  return [numbers, chars];
}

export default splitStringByType;
