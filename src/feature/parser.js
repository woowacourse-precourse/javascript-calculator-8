import Validation from "./validation.js";

let parserInstance;

export default class Parser {
  // 싱글톤 패턴 적용
  // 전역 객체 parserInstance가 비어있는 경우 this 할당
  constructor() {
    if (!parserInstance) {
      parserInstance = this;
    }
    // 이미 할당된 경우 기존 인스턴스 반환
    return parserInstance;
  }

  // 구분자 파싱
  parse(inputValue) {
    // 커스텀 구분자 존재 확인
    const isCustomOperator = this.checkCustomOperator(inputValue);
    if (isCustomOperator) {
      const result = this.#parseValueWithCustomOperator(inputValue);
      return result;
    }
    const result = this.#parseValueWithDefaultOperator(inputValue);
    return result;
  }

  // 커스텀 구분자 존재를 확인하는 함수
  checkCustomOperator(inputValue) {
    // 입력값이 //로 시작하고 개행문자를 포함하는 경우 true를 반환한다.
    if (inputValue.startsWith('//') && inputValue.includes('\\n')) {
      return true;
    }
    // //로 시작하지 않는 경우 false를 반환한다.
    return false;
  }

  getCustomOperator(inputValue) {
    const prefixRegex = new RegExp(/\/\/(.*?)\\n/);
    const customOperator = inputValue.match(prefixRegex)[1];
    return customOperator;
  }

  getNumberPart(inputValue) {
    const prefixRegex = new RegExp(/\/\/(.*?)\\n/);
    const numberPart = inputValue.replace(prefixRegex, '');
    return numberPart;
  }

  // 커스텀 구분자가 포함된 경우 파싱 함수
  #parseValueWithCustomOperator(inputValue) {
    const customOperator = this.getCustomOperator(inputValue);
    const regex = new RegExp(`[,:${customOperator}]`);
    // 입력값에서 커스텀 구분자 정보를 제거
    const formatedValue = this.getNumberPart(inputValue);
    const splitNumbers = formatedValue.split(regex);
    return splitNumbers;
  }

  // 기본 구분자만 포함된 경우 파싱 함수
  #parseValueWithDefaultOperator(inputValue) {
    const splitNumbers = inputValue.split(/[,:]/);
    /*new Validation().isInvalidInputNumber(splitNumbers);*/
    return splitNumbers;
  }

  parseIntNumbers(numberArr) {
    return numberArr.map(Number);
  }
}
