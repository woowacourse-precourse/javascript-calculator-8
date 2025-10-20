import { ERROR_MESSAGES } from './constants/index.js';

class Validator {
  constructor() {
    this.errorMessages = ERROR_MESSAGES;
  }

  // 입력 유효성 검증
  validateInput(input) {
    if (!input || input.trim() === '') {
      return { isValid: true, numbers: [] }; 
    }

    // 커스텀 구분자 입력은 별도 처리
    if (input.startsWith('//')) {
      return { isValid: true, numbers: [] }; 
    }

    // 기본 구분자 입력에 대해서만 검증
    this.checkNegativeNumbers(input);
    const numbers = this.extractNumbers(input);
    this.validateNumberFormat(numbers);

    return { isValid: true, numbers };
  }

  // 음수 체크
  checkNegativeNumbers(input) {
    const negativeNumbers = this.findNegativeNumbers(input);
    if (negativeNumbers.length > 0) {
      throw new Error(this.errorMessages.NEGATIVE_NUMBER);
    }
  }

  // 음수 찾기
  findNegativeNumbers(input) {
    // 기본 구분자로 분리하여 음수 찾기
    const basicNumbers = input.split(/[,:]/).map(str => str.trim());
    const negativeNumbers = basicNumbers.filter(str => {
      const num = parseInt(str, 10);
      return !isNaN(num) && num < 0;
    });

    return negativeNumbers;
  }

  // 숫자 추출 (기본 구분자 기준)
  extractNumbers(input) {
    return input.split(/[,:]/).map(str => str.trim()).filter(str => str !== '');
  }

  // 숫자 형식 검증
  validateNumberFormat(numbers) {
    for (const numStr of numbers) {
      if (!this.isValidNumber(numStr)) {
        throw new Error(this.errorMessages.INVALID_INPUT);
      }
    }
  }

  // 유효한 숫자 형식인지 확인
  isValidNumber(str) {
    // 빈 문자열이 아닌지 확인
    if (!str || str.trim() === '') {
      return false;
    }

    // 숫자로 변환 가능한지 확인
    const num = parseInt(str, 10);
    return !isNaN(num) && num.toString() === str.trim();
  }

  // 커스텀 구분자 입력 검증
  validateCustomInput(input) {
    if (!input.startsWith('//')) {
      throw new Error(this.errorMessages.INVALID_INPUT);
    }

    // 구분자 형식 검증
    this.validateDelimiterFormat(input);
  }

  // 구분자 형식 검증
  validateDelimiterFormat(input) {
    let normalizedInput = input;
    
         // 줄바꿈은 오직 "\\n" 이스케이프만 허용
         if (input.includes('\\n')) {
           normalizedInput = input.replace(/\\n/g, '\n');
         }
    
    const parts = normalizedInput.split('\n');
    if (parts.length !== 2) {
      throw new Error(this.errorMessages.INVALID_INPUT);
    }

    const delimiterPart = parts[0];
    const numbersPart = parts[1];

    // 구분자 부분 검증
    if (delimiterPart.length < 3) { // 최소 "//;" 형식
      throw new Error(this.errorMessages.INVALID_INPUT);
    }

    // 숫자 부분 검증
    if (!numbersPart || numbersPart.trim() === '') {
      throw new Error(this.errorMessages.INVALID_INPUT);
    }
  }
}

export default Validator;
