import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await Console.readLineAsync()
    Console.print(`입력값 확인 : ${input}`)

  }
}

export default App;
