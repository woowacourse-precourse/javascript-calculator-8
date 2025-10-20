export const calculateSumOfNumbers = (numbers) => {
  return numbers.reduce((acc, curr) => {
    return acc + parseInt(curr);
  }, 0);
};
