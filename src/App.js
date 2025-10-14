import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      // 입력
      const input = await Console.readLineAsync(
        '덧셈할 문자열을 입력해 주세요.\n'
      );

      // 계산 결과
      const result = this.calculate(input);

      // 결과 출력
      Console.print(`결과 : ${result}`);
    } catch (error) {
      // 에러 처리
      Console.print(error.message);
      throw error;
    }
  }

  calculate(input) {
    // 계산 로직
    return 0;
  }
}

export default App;
