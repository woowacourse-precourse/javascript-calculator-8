import { VALIDATES } from "./constants/messages.js";

function validNumber(numbers) {
  return numbers.map((value) => {
    const num = Number(value);
    if (Number.isNaN(num)) {
      throw new Error(VALIDATES.NOT_NUMBER_STRING);
    }
    if (num < 0) {
      throw new Error(VALIDATES.NEGATIVE_NUMBER);
    }
    return num;
  });
}

export default validNumber;
