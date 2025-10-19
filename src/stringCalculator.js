class StringCalculator {
  #inputView;
  #outputView;
  #extractNumbers;
  #calculate;

  constructor(inputView, outputView, extractNumbers, sum) {
    this.#inputView = inputView;
    this.#outputView = outputView;
    this.#extractNumbers = extractNumbers;
    this.#calculate = sum;
  }

  async calculate() {
    const userInput = await this.#inputView.readUserInput();
    try {
      const extractNumbers = this.#extractNumbers(userInput);
      const result = this.#calculate(extractNumbers);

      this.#outputView.printResult(result);
    } catch (error) {
      this.#outputView.printError(error.message);
    }
  }
}

export default StringCalculator;
