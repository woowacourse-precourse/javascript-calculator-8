class Numbers {
  #numbers;

  constructor(numbers) {
    this.#numbers = numbers;
  }

  getSum() {
    return this.#numbers.reduce((sum, number) => sum + number, 0);
  }
}

export default Numbers;
