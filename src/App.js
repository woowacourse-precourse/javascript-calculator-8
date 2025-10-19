import { Console } from '@woowacourse/mission-utils';

class App {
  /**
   * 쉼표 또는 콜론을 구분자로 가지는 문자열을 받아 각 숫자의 합을 반환하는 함수
   *
   * @param {string} string - 쉼표 또는 콜론으로 구분된 문자열
   * @returns {number} - 숫자들의 합
   */
  #calculateSum(string) {
    // 1. 입력이 비어있으면 0을 반환
    if (!string) return 0;

    // 2. 콜론을 쉼표로 치환
    const normalizedString = string.replace(/:/g, ',');
    // 3. 쉼표를 기준으로 문자열을 분리한 배열 생성
    const numberStrings = normalizedString.split(',');
    // 4. 배열의 각 항목을 숫자로 변환하여 합산
    const sum = numberStrings.reduce((acc, cur) => acc + Number(cur), 0);

    return sum;
  }

  async run() {
    const input = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

    const result = this.#calculateSum(input);
    Console.print(`결과 : ${result}`);
  }
}

export default App;
