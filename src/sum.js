const validateSumInput = (numbers) => {
  if (!Array.isArray(numbers))
    throw new Error("[ERROR] 배열의 형태가 아닙니다.");

  if (numbers.length === 0)
    throw new Error("[ERROR] 빈 배열은 허용하지 않습니다.");

  const isNumbericElement = numbers.some(
    (number) => typeof number !== "number"
  );
  if (isNumbericElement)
    throw new Error("[ERROR] 배열의 모든 요소는 숫자여야 합니다.");
};

const sum = (numbers) => {
  validateSumInput(numbers);
  const result = numbers.reduce((sum, number) => sum + number, 0);

  return result;
};

export default sum;
