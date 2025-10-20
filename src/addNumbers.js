function addNumbers(numberTokens) {
  let sum = 0;

  numberTokens.forEach((token) => {
    sum += Number(token);
  });

  return sum;
}

export default addNumbers;
