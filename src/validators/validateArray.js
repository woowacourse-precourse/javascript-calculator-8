import {
  INVALID_ARRAY_ERROR,
  EMPTY_ARRAY_ERROR,
} from "../constants/errorMessage.js";

const validateArray = (array) => {
  if (!Array.isArray(array)) throw new Error(INVALID_ARRAY_ERROR);
  if (array.length === 0) throw new Error(EMPTY_ARRAY_ERROR);
};

export default validateArray;
