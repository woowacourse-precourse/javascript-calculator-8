export const hasNumber = (separator) =>
  separator.split('').some((v) => !Number.isNaN(Number(v)));

export const hasInvalidNumber = (numbers) =>
  numbers.some((v) => v < 0 || Number.isNaN(v));
