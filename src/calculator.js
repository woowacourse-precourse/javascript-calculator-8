export function calculator(input) {
    if (input === "") return 0;
  
    const NORMALIZED_INPUT = String(input).replace(/\\n/g, "\n");
  
    // 기본 구분자
    let numbersPart = NORMALIZED_INPUT;
    let DELIMITER = /[,:]/;
  
    // 커스텀 구분자 파싱
    const MATCH_RESULT = NORMALIZED_INPUT.match(/^\/\/(.)\r?\n(.*)$/);
    if (MATCH_RESULT) {
      const CUSTOM_DELIMITER = MATCH_RESULT[1];
      numbersPart = MATCH_RESULT[2];
  
      const ESCAPED_DELIMITER = CUSTOM_DELIMITER.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      DELIMITER = new RegExp(`[,:${ESCAPED_DELIMITER}]`);

    } else if (NORMALIZED_INPUT.startsWith("//")) {
        throw new Error("[ERROR] 잘못된 형식입니다.");
    }
  
    const tokens = numbersPart.split(DELIMITER);
    let sum = 0;
  
    for (const token of tokens) {
      if (token === "") throw new Error("[ERROR] 잘못된 숫자입니다.");
      const number = Number(token);
      if (Number.isNaN(number) || number < 0) {
        throw new Error("[ERROR] 잘못된 숫자입니다.");
      }
      sum += number;
    }
  
    return sum;
  }
  