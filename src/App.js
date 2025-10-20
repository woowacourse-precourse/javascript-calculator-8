class Calculator {
  constructor() {
    this.basicSeparators = ",:";
    this.customSeparator = null;
  }
}

class App {
  constructor() {
    this.calculator = new Calculator();
  }
  async run() {}
}

export default App;
