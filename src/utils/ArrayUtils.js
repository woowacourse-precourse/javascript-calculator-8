class ArrayUtils {
  /**
   * 주어진 숫자 배열의 모든 원소를 더한 합계를 반환한다.
   *
   * @param {number[]} numbers - 합계를 구할 숫자 배열
   * @returns {number} 모든 원소의 합계
   * @throws {Error} 입력값이 배열이 아닐 경우
   */
  static sum(numbers) {
    if (!Array.isArray(numbers)) {
      throw new Error('입력값이 배열이 아닙니다.');
    }
    return numbers.reduce((a, c) => a + c, 0);
  }
}

export default ArrayUtils;
