export function getNumberFromString(input) {
  const sort = input.split(/[, :]/);
  return sort.map(Number);
}
