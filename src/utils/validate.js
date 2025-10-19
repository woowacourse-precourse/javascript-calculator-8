export const hasNumber = (separator) =>
  separator.split('').some((v) => !Number.isNaN(Number(v)));
