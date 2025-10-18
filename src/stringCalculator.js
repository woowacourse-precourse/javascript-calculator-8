class StringCalculator {
  #inputView;
  #outputView;
  #extractNumber;
  #calculate;

  constructor(inputView, outputView, extractNumber, calculate) {
    this.#inputView = inputView;
    this.#outputView = outputView;
    this.#extractNumber = extractNumber;
    this.#calculate = calculate;
  }

  async calculate() {
    const userInput = await this.#inputView.readUserInput();
    try {
      const extractNumbers = this.#extractNumber(userInput);
      const result = this.#calculate(extractNumbers);

      this.#outputView.printResult(result);
    } catch (error) {
      this.#outputView.printError(error.message);
    }
  }
}

export default StringCalculator;
