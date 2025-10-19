class Utils {
  // 정규식 특수문자 이스케이프
  static escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  static sliceWithDelimiter(input) {
    // 커스텀 구분자 처리
    if (input.startsWith('//')) {
      const delimiterEndIndex = input.indexOf('\\n');
      const customDelimiter = input.slice(2, delimiterEndIndex);
      const numbers = input.slice(delimiterEndIndex + 2);

      return {
        delimiter: new RegExp(this.escapeRegExp(customDelimiter)), 
        numbers 
      };
    }

    // 기본 구분자
    return { 
      delimiter: /[,:]/,  
      numbers: input 
    };
  }
}

export default Utils;
