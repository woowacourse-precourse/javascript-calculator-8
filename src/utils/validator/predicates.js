const isNotEmpty = (item) => item !== '';
const isNumeric = (item) => !Number.isNaN(Number(item));
const isPositive = (item) => Number(item) > 0;

export { isNotEmpty, isNumeric, isPositive };
