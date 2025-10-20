class Validator {
  validate(numbers) {
    if (numbers.length === 0) {
      return numbers;
    }

    numbers.forEach((num) => {
      this.checkEmpty(num);
      this.checkIsNumber(num);
      this.checkNegative(num);
    });
    return numbers;
  }

  //비어있는가
  checkEmpty(num) {
    if (num === '') {
      throw new Error('[ERROR] 연속된 구분자 사용');
    }
  }

  //숫자인가
  checkIsNumber(num) {
    if (isNaN(num)) {
      throw new Error('[ERROR] 잘못된 입력 형식');
      //숫자가 아니면 구분자를 설정 안했거나, 숫자를 잘못 입력했거나 경우의 수가 많음
    }
  }

  //음수인가
  checkNegative(num) {
    if (Number(num) <= 0) {
      throw new Error('[ERROR] 음수 혹은 0 입력');
    }
  }
}

export default Validator;
