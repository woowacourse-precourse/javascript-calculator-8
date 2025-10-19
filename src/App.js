import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';
import CalculatorService from './service/CalculatorService.js';
import CalculatorController from './controller/CalculatorController.js';

class App {
  async run() {
    const inputView = new InputView();
    const outputView = new OutputView();

    const calculatorService = new CalculatorService();

    const calculatorController = new CalculatorController(
      inputView,
      outputView,
      calculatorService
    );

    return calculatorController.start();
  }
}

export default App;
