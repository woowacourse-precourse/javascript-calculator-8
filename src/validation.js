import { ERROR_MESSAGES } from "./constants.js";

// 모든 토큰이 숫자로 변환 가능한지 검사하고, 숫자 배열로 반환
export function validAllNumbers(tokens) {
  const numbers = tokens.map((t) => Number(t));
  const hasNonNumber = numbers.some((n) => Number.isNaN(n));
  if (hasNonNumber) {
    throw new Error(ERROR_MESSAGES.NOT_NUMBER);
  }
  return numbers;
}

// 모든 수가 양수(>0)인지 검사
export function validAllPositive(numbers) {
  const hasNonPositive = numbers.some((n) => n <= 0);
  if (hasNonPositive) {
    throw new Error(ERROR_MESSAGES.NOT_POSITIVE);
  }
}