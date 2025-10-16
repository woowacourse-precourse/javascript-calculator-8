import { VALIDATES } from "./constants/messages";

async function getResult(separator, input) {
  const numbers = [];
  const index = input.indexOf("\\n");
  const sliceInput = index === -1 ? input : input.slice(index + 2);
  let tempNumber = "";
  for (let char of sliceInput) {
    if (separator.includes(char)) {
      if (tempNumber) {
        numbers.push(tempNumber);
        tempNumber = "";
      }
    } else tempNumber += char;
  }

  if (tempNumber) {
    numbers.push(tempNumber);
  }
  const result = numbers.map((number) => {
    const num = Number(number);
    if (isNaN(number)) {
      throw new Error(VALIDATES.NOT_NUMBER_STRING);
    }
    if (num < 0) {
      throw new Error(VALIDATES.NEGATIVE_NUMBER);
    }
    return num;
  });
  return result.reduce((a, b) => a + Number(b), 0);
}

export default getResult;
