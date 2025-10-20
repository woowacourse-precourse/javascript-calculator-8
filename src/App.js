import CalculatorController from "./controllers/CalculatorController.js";

class App {
  async run() {
    const controller = new CalculatorController();
    await controller.run();
  }
}

export default App;
