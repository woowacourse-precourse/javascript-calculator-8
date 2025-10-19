import Utils from './Utils.js';
import Validation from './Validation.js';

class Calculator {
  static calculate(input) {
    // 빈 문자열 처리
    if (input === '') {
      return 0;
    }

    const { delimiter, numbers } = Utils.sliceWithDelimiter(input);
    const numArray = numbers.split(delimiter);
    
    // 숫자 검증 및 변환
    const validatedNumbers = Validation.validateAndParse(numArray);
    
    const value = validatedNumbers.reduce((acc, cur) => acc + cur, 0);
    return value;
  }
}

export default Calculator;
