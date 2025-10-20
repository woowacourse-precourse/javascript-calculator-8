import sum from "./sum.js";
import validNumber from "./validNumber.js";

function getResult(separator, input) {
  const numbers = [];
  const index = input.indexOf("\\n");
  // 문자열부분 slice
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
  //멘 뒤에 숫자 넣어줌
  if (tempNumber) {
    numbers.push(tempNumber);
  }
  // 숫자 배열 유효성 검사
  const result = validNumber(numbers);
  // 합 추출
  return sum(result);
}

export default getResult;
