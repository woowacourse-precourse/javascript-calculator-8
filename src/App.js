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
    //빈 문자열
    if (input === '') {
      return 0;
    }

    //기본구분자 처리
    const numbers = input.split(/[,:]/);
    const sum = numbers.reduce((a, b) => {
      return a + Number(b);
    }, 0);

    return sum;
  }
}

export default App;
