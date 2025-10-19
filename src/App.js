import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    const input = await Console.readLineAsync(
      '덧셈할 문자열을 입력해 주세요.\n',
    );

    const result = this.calculate(input);
    Console.print(`결과 : ${result}`);
  }

  // eslint-disable-next-line class-methods-use-this
  calculate(input) {
    // 문자열이면 0 반환
    if (input.trim() === '') {
      return 0;
    }
    // 커스텀 구분자 제외 문자열 저장 변수
    let remainingInput = input;
    // 기본 구분자 추가
    const delimiters = [',', ':'];
    // 커스텀 구분자 추가
    const custom = input.match(/^\/\/(.)\\n/);
    if (custom) {
      delimiters.push(custom[1]); // 커스텀 구분자 추가
      remainingInput = input.slice(custom[0].length); // //구분자\n 제거
    }
    // 구분자 배열을 join하여 정규식 생성
    const splitter = new RegExp(`[${delimiters.join('')}]`);

    // 기본 구분자, 커스텀 구분자 기준으로 분리
    const tokens = remainingInput.split(splitter).map((token) => {
      const parsed = token.trim();

      // 토큰이 비거나 공백이라면 0으로 처리
      if (parsed === '') {
        return 0;
      }
      const num = Number(parsed);

      // 구분자를 제외한 남은 문자가 양의 숫자가 아니면 에러 발생
      if (!/^\d+$/.test(parsed)) {
        throw new Error('[ERROR] 양의 숫자, 커스텀 구분자, 구분자 이외의 값');
      }

      return num;
    });

    // 모든 숫자를 합산
    return tokens.reduce((sum, num) => sum + num, 0);
  }
}

export default App;
