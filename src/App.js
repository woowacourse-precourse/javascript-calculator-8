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
    } else {
      defaultMode = true
    }

    if (customMode) {
      let med = input.split('\\n')
      let chunks = med[0].split('//')
      let identifier = chunks[1]

      let numbers = input.substr(5).split(identifier).map(Number)
      let sum = numbers.reduce((prev, curr) => prev + curr)
      Console.print("결과: " + sum)
    }

    if (defaultMode) {
      let numbers = input.split(/:|,/).map(Number)
      let sum = numbers.reduce((prev, curr) => prev + curr)

      Console.print("결과 : " + sum)
    }



    // 구분자 확인

  }
}

export default App;
