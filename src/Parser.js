import { DELIMITERS } from './constants/index.js';

class Parser {
  constructor() {
    this.delimiters = DELIMITERS;
  }

  // 입력을 파싱하여 숫자 배열로 반환 (기본 구분자 + 커스텀 구분자 지원)
  parse(input) {
    if (!input || input.trim() === '') {
      return [];
    }

    // 커스텀 구분자 체크: "//;\n1;2;3" 형식
    if (input.startsWith('//')) {
      return this.parseCustomDelimiter(input);
    }

    // 기본 구분자로 분리
    return this.parseDefaultDelimiter(input);
  }

  // 기본 구분자(, :)로 문자열을 분리
  parseDefaultDelimiter(input) {
    const numbers = input.split(/[,:]/).map(str => str.trim());
    
    return numbers
      .filter(str => str !== '')
      .map(str => parseInt(str, 10));
  }

  // 커스텀 구분자로 문자열을 분리
  parseCustomDelimiter(input) {
    // "//;\n1" 또는 "//;\\n1" 또는 "//[;][%]\n1;2%3" 형식 처리
    let normalizedInput = input;
    
    // "\\n"을 실제 "\n"으로 변환
    if (input.includes('\\n')) {
      normalizedInput = input.replace(/\\n/g, '\n');
    }
    
    // "//;\n1" 또는 "//[;][%]\n1;2%3" 형식에서 구분자와 숫자 부분 분리
    const parts = normalizedInput.split('\n');
    if (parts.length !== 2) {
      throw new Error('[ERROR] 잘못된 커스텀 구분자 형식입니다.');
    }

    const delimiterPart = parts[0]; // "//;" 또는 "//[;][%]"
    const numbersPart = parts[1];   // "1" 또는 "1;2%3"

    // 다중 구분자 체크: "[;][%]" 형식
    if (delimiterPart.includes('[') && delimiterPart.includes(']')) {
      return this.parseMultipleDelimiters(delimiterPart, numbersPart);
    }

    // 단일 구분자 처리: "//;" -> ";"
    const customDelimiter = delimiterPart.substring(2);
    if (!customDelimiter) {
      throw new Error('[ERROR] 커스텀 구분자가 지정되지 않았습니다.');
    }

    // 커스텀 구분자로 숫자 분리
    const numbers = numbersPart.split(customDelimiter).map(str => str.trim());
    
    return numbers
      .filter(str => str !== '')
      .map(str => parseInt(str, 10));
  }

  // 다중 구분자 처리: "//[;][%]" -> [";", "%"]
  parseMultipleDelimiters(delimiterPart, numbersPart) {
    // 정규식으로 구분자들 추출: /\[(.*?)\]/g
    const delimiterRegex = /\[(.*?)\]/g;
    const delimiters = [];
    let match;

    while ((match = delimiterRegex.exec(delimiterPart)) !== null) {
      delimiters.push(match[1]);
    }

    if (delimiters.length === 0) {
      throw new Error('[ERROR] 다중 구분자가 지정되지 않았습니다.');
    }

    // 특수문자 이스케이프 처리
    const escapedDelimiters = delimiters.map(delimiter => 
      delimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );

    // 구분자들을 정규식으로 결합: [";", "%"] -> ";|%"
    const combinedRegex = new RegExp(escapedDelimiters.join('|'), 'g');
    
    // 숫자 분리
    const numbers = numbersPart.split(combinedRegex).map(str => str.trim());
    
    return numbers
      .filter(str => str !== '')
      .map(str => parseInt(str, 10));
  }
}

export default Parser;
