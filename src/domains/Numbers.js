import { validatePositive } from '../utils/validators.js';

class Numbers {
  #numbers;

  constructor(numbers) {
    numbers.forEach(validatePositive);
    this.#numbers = numbers;
  }

  getSum() {
    return this.#numbers.reduce((sum, number) => sum + number, 0);
  }
}

export default Numbers;
