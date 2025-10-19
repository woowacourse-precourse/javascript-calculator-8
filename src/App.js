class App {
  splitString(input, separators) {
    const REGEXP_SEPARATOR = new RegExp(`[${separators}]`)
    const SPLITED_RESULT = input.split(REGEXP_SEPARATOR);
    return SPLITED_RESULT;
  }

  calculateSum(SPLITED_RESULT) {
    let sum = 0;

    SPLITED_RESULT.forEach((value) => {
      if(Number(value) <= 0) {
        // 음수나 0이 입력된 경우 에러를 발생
        return console.error("[ERROR] 양수로 구성된 문자열을 입력해야 합니다.");
      }
      sum += Number(value);
    })
    return sum;
  }
}

export default App;
