function addNumbers(numbers) {
  let sum = 0;

  numbers.forEach((num) => {
    sum += Number(num);
  });

  return sum;
}

export default addNumbers;
