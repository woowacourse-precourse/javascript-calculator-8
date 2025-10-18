import {
  INVALID_ARRAY_ERROR,
  EMPTY_ARRAY_ERROR,
  NON_NUMERIC_ELEMENT_ERROR,
} from "./constants/errorMessage.js";

const validateSumInput = (numbers) => {
  if (!Array.isArray(numbers)) throw new Error(INVALID_ARRAY_ERROR);

  if (numbers.length === 0) throw new Error(EMPTY_ARRAY_ERROR);

  const isNumbericElement = numbers.some(
    (number) => typeof number !== "number"
  );
  if (isNumbericElement) throw new Error(NON_NUMERIC_ELEMENT_ERROR);
};

const sum = (numbers) => {
  validateSumInput(numbers);
  const result = numbers.reduce((sum, number) => sum + number, 0);

  return result;
};

export default sum;
