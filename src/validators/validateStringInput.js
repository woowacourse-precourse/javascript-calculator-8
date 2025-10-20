import { NOT_STRING_ERROR } from "../constants/errorMessage.js";

const validateStringInput = (stringInput) => {
  if (typeof stringInput !== "string") throw new Error(NOT_STRING_ERROR);
};

export default validateStringInput;
