class Validator {
  static validate(numbers) {
    if (numbers.some((n) => isNaN(n))) {
      throw new Error("[ERROR] 숫자가 아닌 값이 포함되어 있습니다.");
    }
    if (numbers.some((n) => n < 0)) {
      throw new Error("[ERROR] 음수는 허용되지 않습니다.");
    }
  }
}

export default Validator;
