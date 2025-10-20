export function catchError(numbers) {
  const NEGATIVE_NUMBERS = numbers.filter((n) => n < 0);
  if (NEGATIVE_NUMBERS.length > 0) {
    throw new Error("[ERROR]");
  }
}
