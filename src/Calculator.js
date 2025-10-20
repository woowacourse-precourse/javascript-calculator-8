const Calculator = {
  add(input) {
    // 빈 문자열 처리
    if (input === "") return 0;

    // 기본 구분자 처리
    const values = input.split(/[,:]/);
    const numbers = values.map(Number);

    // 숫자 합산
    return numbers.reduce((acc, cur) => acc + cur, 0);
  },
};

export default Calculator;
