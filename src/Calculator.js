class Calculator {
  constructor() {}

  // 숫자 배열의 합을 계산 (단일 책임: 숫자 합산만 수행)
  sum(numbers) {
    if (!numbers || numbers.length === 0) {
      return 0;
    }

    return numbers.reduce((total, num) => total + num, 0);
  }

  // 계산 결과를 포맷팅하여 반환 (출력 형식 담당)
  formatResult(result) {
    return `결과 : ${result}`;
  }

  // 숫자 유효성 검증 (추가 기능)
  validateNumbers(numbers) {
    if (!Array.isArray(numbers)) {
      throw new Error('[ERROR] 숫자 배열이 아닙니다.');
    }

    const invalidNumbers = numbers.filter(num => isNaN(num) || num === null || num === undefined);
    if (invalidNumbers.length > 0) {
      throw new Error('[ERROR] 유효하지 않은 숫자가 포함되어 있습니다.');
    }

    return true;
  }
}

export default Calculator;
