import { Console } from '@woowacourse/mission-utils';

class App {
  /**
   * 문자열을 받아 구분자를 기준으로 숫자를 분리하여 합산하는 함수
   * - 기본 구분지: 쉼표(,) 또는 콜론(:)
   * - 커스텀 구분자: "//"와 "\n" 사이의 문자 (예: "//;\n1;2;3" => 세미콜론(;))
   *
   * @param {string} string - 구분자로 구분된 문자열
   * @returns {number} - 숫자들의 합
   */
  #calculateSum(string) {
    // 1. 입력이 비어있으면 0을 반환
    if (!string) return 0;

    // 2. 기본값 설정
    let numberString = string;
    let delimiterRegex = /[,:]/g; // 기본 구분자

    // 3. 커스텀 구분자 확인 및 설정
    if (string.startsWith('//') && string.includes('\\n')) {
      const newlineIndex = string.indexOf('\\n');

      // 커스텀 구분자 추출
      const customDelimiter = string.substring(2, newlineIndex);
      // 커스텀 구분자를 사용하도록 정규식 변경
      const escapedDelimiter = customDelimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      delimiterRegex = new RegExp(escapedDelimiter, 'g');
      // 실제 계산할 문자열("\n" 뒷부분)
      numberString = string.substring(newlineIndex + 2);
    }

    // 4. 설정된 구분자(delimiterRegex)를 기준으로 문자열 분리
    const numberStrings = numberString.split(delimiterRegex);

    // 5. 문자열 배열 유효성 검사
    const numbers = numberStrings.map(Number);
    // 숫자가 아니거나(NaN) 0보다 작은지(음수) 확인
    const invalidInput = numbers.some((n) => isNaN(n) || n < 0);
    // 잘못된 값이 있다면 Error
    if (invalidInput) {
      throw new Error('[ERROR] 입력은 구분자와 양수로 구성된 문자열이어야 합니다.');
    }

    // 6. 배열의 각 항목을 숫자로 변환하여 합산
    const sum = numberStrings.reduce((acc, cur) => acc + Number(cur), 0);

    return sum;
  }

  async run() {
    try {
      const input = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

      const result = this.#calculateSum(input);
      Console.print(`결과 : ${result}`);
    } catch (err) {
      Console.print(err.message);
      // 에러 발생 시 종료
      throw err;
    }
  }
}

export default App;
