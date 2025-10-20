import { DELIMITERS } from './constants/index.js';

class Parser {
  constructor() {
    this.delimiters = DELIMITERS;
  }

  // 메인 파싱 메서드: 입력 해석, 구분자 추출, 숫자 배열 반환
  parse(input) {
    if (!input || input.trim() === '') {
      return [];
    }

    // 입력 타입 판별 및 적절한 파서 선택
    const inputType = this.detectInputType(input);
    return this.parseByType(input, inputType);
  }

  // 입력 타입 감지
  detectInputType(input) {
    if (input.startsWith('//')) {
      return this.hasMultipleDelimiters(input) ? 'multiple' : 'single';
    }
    return 'default';
  }

  // 다중 구분자 여부 확인
  hasMultipleDelimiters(input) {
    return input.includes('[') && input.includes(']');
  }

  // 타입별 파싱 실행
  parseByType(input, type) {
    switch (type) {
      case 'multiple':
        return this.parseMultipleDelimiters(input);
      case 'single':
        return this.parseSingleDelimiter(input);
      case 'default':
        return this.parseDefaultDelimiter(input);
      default:
        throw new Error('[ERROR] 지원하지 않는 입력 형식입니다.');
    }
  }

  // 기본 구분자(, :)로 문자열을 분리
  parseDefaultDelimiter(input) {
    const numbers = input.split(/[,:]/).map(str => str.trim());
    
    return numbers
      .filter(str => str !== '')
      .map(str => parseInt(str, 10));
  }

  // 단일 커스텀 구분자로 문자열을 분리
  parseSingleDelimiter(input) {
    // "//;\n1" 또는 "//;\\n1" 형식 처리
    const normalizedInput = this.normalizeInput(input);
    const { delimiterPart, numbersPart } = this.splitInputParts(normalizedInput);

    // 단일 구분자 추출: "//;" -> ";"
    const customDelimiter = delimiterPart.substring(2);
    if (!customDelimiter) {
      throw new Error('[ERROR] 커스텀 구분자가 지정되지 않았습니다.');
    }

    // 커스텀 구분자로 숫자 분리
    return this.parseNumbers(numbersPart, customDelimiter);
  }

  // 다중 구분자로 문자열을 분리
  parseMultipleDelimiters(input) {
    const normalizedInput = this.normalizeInput(input);
    const { delimiterPart, numbersPart } = this.splitInputParts(normalizedInput);

    // 정규식으로 구분자들 추출: /\[(.*?)\]/g
    const delimiters = this.extractDelimiters(delimiterPart);
    
    // 구분자들을 정규식으로 결합
    const combinedRegex = this.createCombinedRegex(delimiters);
    
    // 숫자 분리
    return this.parseNumbers(numbersPart, combinedRegex);
  }

  // 입력 정규화: "\\n" -> "\n"
  normalizeInput(input) {
    return input.includes('\\n') ? input.replace(/\\n/g, '\n') : input;
  }

  // 입력을 구분자 부분과 숫자 부분으로 분리
  splitInputParts(input) {
    const parts = input.split('\n');
    if (parts.length !== 2) {
      throw new Error('[ERROR] 잘못된 커스텀 구분자 형식입니다.');
    }
    return {
      delimiterPart: parts[0],
      numbersPart: parts[1]
    };
  }

  // 정규식으로 구분자들 추출
  extractDelimiters(delimiterPart) {
    const delimiterRegex = /\[(.*?)\]/g;
    const delimiters = [];
    let match;

    while ((match = delimiterRegex.exec(delimiterPart)) !== null) {
      delimiters.push(match[1]);
    }

    if (delimiters.length === 0) {
      throw new Error('[ERROR] 다중 구분자가 지정되지 않았습니다.');
    }

    return delimiters;
  }

  // 구분자들을 정규식으로 결합
  createCombinedRegex(delimiters) {
    // 특수문자 이스케이프 처리
    const escapedDelimiters = delimiters.map(delimiter => 
      delimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    return new RegExp(escapedDelimiters.join('|'), 'g');
  }

  // 숫자 파싱 공통 로직
  parseNumbers(numbersPart, delimiter) {
    const numbers = numbersPart.split(delimiter).map(str => str.trim());
    return numbers
      .filter(str => str !== '')
      .map(str => parseInt(str, 10));
  }
}

export default Parser;
