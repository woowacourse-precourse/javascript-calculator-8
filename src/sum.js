import validateArray from "./validators/validateArray.js";
import { NON_NUMERIC_ELEMENT_ERROR } from "./constants/errorMessage.js";

const validateNumbers = (numbers) => {
  const hasNumbericElement = numbers.some(
    (number) => typeof number !== "number"
  );
  if (hasNumbericElement) throw new Error(NON_NUMERIC_ELEMENT_ERROR);
};

const sum = (numbers) => {
  validateArray(numbers);
  validateNumbers(numbers);
  const result = numbers.reduce((sum, number) => sum + number, 0);

  return result;
};

export default sum;
