// 🚨 for-in, for-of 자제할 것
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await Console.readLineAsync('덧셈할 문자열을 입력해주세요.')

    let customMode = false
    let defaultMode = false

    if (input.startsWith('//')) {
      customMode = true
    }

    let sum = 0
    let numbers = []

    if (customMode) {
      // 커스텀 구분자
      const identifier = input.match(/^\/\/(.*?)\\n/)[1];
      const numbersPart = input.split('\\n')[1];
      numbers = numbersPart.split(identifier).map(Number)
    } else {
      // 기본 구분자
      numbers = input.split(/:|,/).map(Number)
    }

    // 예외처리
    let gotError = numbers.some((elem) => isNaN(elem) || elem < 0);


    if (gotError) {
      throw new Error("[ERROR]")
    } else {
      sum = numbers.reduce((prev, curr) => prev + curr, 0);
      Console.print("결과 : " + sum)
    }
  }
}

export default App;
