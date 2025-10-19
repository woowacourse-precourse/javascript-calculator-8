class StringAdditionCalculator {

  // ""이 입력될경우 0 출력
  static add(text) {
    if (!text || text === "") {
      return 0;
    }

    // 기본 구분자
    const defaultSeparator = /,|:/;
    
    // 숫자 추출 후 정수 배열로 변환
    const numbers = text
      .split(defaultSeparator)
      .map(number => parseInt(number.trim(), 10));

    // 총합
    return numbers.reduce((sum, number) => sum + number, 0);
  }
}

export default StringAdditionCalculator;