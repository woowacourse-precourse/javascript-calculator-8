import { ERROR_MESSAGES } from "./constants.js";

// 숫자로 변환 가능한지 검사 (배열 전체)
export function validAllNumbers(tokens){
    const numbers = tokens.map((t) => Number(t));
    const hasNonNumber = numbers.some((n)=> Number.isNaN(n));
    if (hasNonNumber) throw new Error(ERROR_MESSAGES.NOT_NUMBER);
    return numbers; // 이후 단계에서 합계를 내기 위해 숫자 배열을 리턴했음
}

// 양수(1,2,3,...)만 허용
export function validAllPositive(numbers){
    const hasNonPositive = numbers.some((n) => n <= 0);
    if (hasNonPositive) throw new Error(ERROR_MESSAGES.NOT_POSITIVE);
    // 리턴 필요 x
}