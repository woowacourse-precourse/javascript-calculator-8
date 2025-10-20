class Calculator {
  constructor() {}

  // 숫자 배열의 합을 계산
  sum(numbers) {
    if (!numbers || numbers.length === 0) {
      return 0;
    }

    return numbers.reduce((total, num) => total + num, 0);
  }

  // 계산 결과를 포맷팅하여 반환
  formatResult(result) {
    return `결과 : ${result}`;
  }
}

export default Calculator;
