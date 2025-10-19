// 🚨 for-in, for-of 자제할 것
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 문자열 입력
    const input = await Console.readLineAsync('덧셈할 문자열을 입력해주세요.')
    // default, custom 판단 how? => //로 시작하면 custom?
    let customMode = false
    let defaultMode = false

    if (input.startsWith('//')) {
      customMode = true
    }

    let sum = 0
    let numbers = []
    if (customMode) {
      const identifier = input.match(/^\/\/(.*?)\\n/)[1];

      const numbersPart = input.split('\\n')[1];

      numbers = numbersPart.split(identifier).map(Number)

    } else {
      numbers = input.split(/:|,/).map(Number)
    }
    sum = numbers.reduce((prev, curr) => prev + curr);
    Console.print("결과 : " + sum)
  }
}

export default App;
