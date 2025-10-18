import InputView from "./InputView.js";
import OutputView from "./OutputView.js";

class App {
  async run() {
    const input = await InputView.readInput();
    OutputView.printResult(0); // 초기 테스트용
  }
}

export default App;
