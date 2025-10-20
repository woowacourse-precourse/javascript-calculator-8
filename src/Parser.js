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
    // 대괄호 형식: //[;][%] 또는 //[(공백)$]
    if (input.includes('[') && input.includes(']')) {
      return true;
    }
    
    // 공백이 포함된 구분자 형식: //(공백)$ (공백이 포함된 경우)
    const delimiterPart = input.split('\n')[0];
    if (delimiterPart && delimiterPart.startsWith('//')) {
      const customDelimiter = delimiterPart.substring(2);
      // 공백이 섞인 경우 → 다중으로 간주(세부 처리는 extractDelimiters에서 에러/허용 분기)
      if (customDelimiter.includes(' ')) {
        return true;
      }
      // 공백은 없지만 다문자라면(예: "#$%") 각 문자를 개별 구분자로 처리하기 위해 다중으로 간주
      if (customDelimiter.length > 1) {
        return true;
      }
    }
    
    return false;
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
      const customDelimiter = delimiterPart.substring(2);
      
      // 공백이 포함된 비대괄호 형식 처리 규칙
      // - 공백이 섞여 있고, 공백 기준으로 2개 이상 토큰이면 애매하므로 대괄호 형식을 강제
      //   예: "//$ % ^"  -> 에러: //[ ][%][^] 사용 권장
      // - 전부 공백으로만 구성된 경우는 그 전체 공백을 하나의 구분자로 허용
      // - 단일 토큰이지만 선/후행 공백이 있는 경우는 그 공백을 포함한 전체를 하나의 구분자로 허용
      if (customDelimiter.includes(' ')) {
        const tokens = customDelimiter.split(/\s+/).filter(Boolean);
        const trimmed = customDelimiter.trim();
        const isAllSpaces = trimmed.length === 0;
        if (tokens.length > 1) {
          throw new Error('[ERROR] 공백이 섞인 커스텀 구분자는 대괄호 형식으로 명시하세요. 예: //[ ][%][^]');
        }
        if (isAllSpaces) {
          return [customDelimiter];
        }
        return [customDelimiter];
      }
      
      // 공백이 없는 경우: 각 문자를 개별 구분자로 처리
      return customDelimiter.split('');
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
    let numbers;
    
    // 정규식 객체인 경우와 문자열인 경우를 구분
    if (delimiter instanceof RegExp) {
      numbers = numbersPart.split(delimiter).map(str => str.trim());
    } else {
      numbers = numbersPart.split(delimiter).map(str => str.trim());
    }
    
    return numbers
      .filter(str => str !== '')
      .map(str => parseInt(str, 10));
  }
}

export default Parser;
