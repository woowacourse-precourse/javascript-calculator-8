export function add(text) {
  if (text === null || text.length === 0) {
    return 0;
  }

  const numbers = text.split(/[,\:]/);
  let sum = 0;
  for (const number of numbers) {
    if (number === "") continue;
    const num = Number(number);

    sum += num;
  }

  return sum;
}
