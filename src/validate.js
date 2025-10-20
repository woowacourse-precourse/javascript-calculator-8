const IsInputValidate = (numbers) => {
  numbers.forEach((number) => {
    if (number === "") {
      throw new Error("[ERROR] 빈 문자열은 입력할 수 없습니다.");
    }
    if (number <= 0) {
      throw new Error("[ERROR] 양수만 입력할 수 있습니다.");
    }
  });
};

export default IsInputValidate;
