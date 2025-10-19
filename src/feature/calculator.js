export class Calculator {
  constructor() {}

  calculate(numbers) {
    if (numbers.length === 0) {
      return 0;
    }
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
      sum = this.#add(sum, numbers[i]);
    }
    return sum;
  }

  #add(beforeNumber, afterNumber) {
    return beforeNumber + afterNumber;
  }
}
