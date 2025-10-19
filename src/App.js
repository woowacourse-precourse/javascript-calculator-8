import StringCalculator from "./stringCalculator.js";
import readUserInput from "./Console/inputView.js";
import outputView from "./Console/outputView.js";
import extractNumbers from "./extractNumbers.js";
import sum from "./sum.js";
class App {
  async run() {
    const stringCalculator = new StringCalculator(
      readUserInput,
      outputView,
      extractNumbers,
      sum
    );

    await stringCalculator.calculate();
  }
}

export default App;
