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

  /**
   * 배열의 모든 원소가 주어진 조건을 만족하는지 검사한다.
   *
   * @template T
   * @param {T[]} array - 검사할 배열
   * @param {(element: T) => boolean} callback - 각 원소를 테스트할 콜백 함수
   * @returns {boolean} 모든 원소가 조건을 만족하면 true, 아니면 false
   */
  static all(array, callback) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      return false;
    }

    return array.every(callback);
  }
}

export default ArrayUtils;
