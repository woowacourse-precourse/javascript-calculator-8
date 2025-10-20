import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    const input = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');
    const result = this.calculate(input);
    Console.print(`결과 : ${result}`);
  }

  calculate(raw) {
    if (raw === '') return 0;

    // 1) 앞뒤 공백 제거
    let input = raw.trim();
    // 2) 사용자가 콘솔에 '\n'을 문자로 입력한 경우 실제 줄바꿈으로 변환
    input = input.replace(/\\n/g, '\n');

    // 3) 커스텀 구분자: //<delim>\n<nums>  (정규식으로 안전하게 파싱)
    const m = input.match(/^\/\/(.)\n([\s\S]*)$/);
    if (m) {
      const [, delimiter, numbersPart] = m;        // m[1] = 구분자, m[2] = 숫자들
      return this.sum(numbersPart.split(delimiter));
    }

    // 4) 기본 구분자(, 또는 :)
    return this.sum(input.split(/,|:/));
  }

  sum(tokens) {
    // 빈 토큰 대비(예: "1,,2")를 안전하게 처리
    const nums = tokens.filter(t => t !== '').map(Number);
    return nums.reduce((sum, num) => sum + num, 0);
  }
}

export default App;