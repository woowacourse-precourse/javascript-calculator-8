// 🚨 for-in, for-of 자제할 것
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 문자열 입력
    try {
      const input = await Console.readLineAsync('덧셈할 문자열을 입력해주세요.')
      // default, custom 판단 how?
    } catch (error) {
      Console.print('[ERROR]')
      throw Error
    }

    // 구분자 확인

  }
}

export default App;
