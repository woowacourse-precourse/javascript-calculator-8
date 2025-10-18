import StringCalculator from "./stringCalculator.js";
import readUserInput from "./Console/inputView.js";
import outputView from "./Console/outputView.js";
import extractNumber from "./extractNumber.js";
import sum from "./sum.js";
class App {
  async run() {
    const stringCalculator = new StringCalculator(
      readUserInput,
      outputView,
      extractNumber,
      sum
    );

    await stringCalculator.calculate();
  }
}

export default App;
