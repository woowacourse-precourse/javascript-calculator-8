
class Calculator {
  add(string) {
    if (!string) {
      return 0;
    }

    const numbers = string.split(/[,:]/).map(Number);

    return numbers.reduce((acc, current) => acc + current, 0);
  }
}

export default Calculator;