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
    // 쉼표(,) 또는 콜론(:) 구분자 기준으로 분리
    const tokens = input.split(/[,:]/).map((token) => {
      const parsed = token.trim();

      // 토큰이 비거나 공백이라면 0으로 처리
      if (parsed === '') {
        return 0;
      }
      const num = Number(parsed);

      return num;
    });

    // 모든 숫자를 합산
    return tokens.reduce((sum, num) => sum + num, 0);
  }
}

export default App;
