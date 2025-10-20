import { DELIMITERS } from './constants/index.js';

class Parser {
  constructor() {
    this.delimiters = DELIMITERS;
  }

  // 기본 구분자(, :)로 문자열을 분리하여 숫자 배열로 반환
  parse(input) {
    if (!input || input.trim() === '') {
      return [];
    }

    // 기본 구분자로 분리
    const numbers = input.split(/[,:]/).map(str => str.trim());
    
    // 빈 문자열 제거 및 숫자 변환
    return numbers
      .filter(str => str !== '')
      .map(str => parseInt(str, 10));
  }
}

export default Parser;
