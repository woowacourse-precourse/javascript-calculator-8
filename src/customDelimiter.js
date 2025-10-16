import { CUSTOM_DELIMITER_REGEXP } from "./constants/delimiter.js";

const parseCustomDelimiter = (inputString) => {
  const execResult = CUSTOM_DELIMITER_REGEXP.exec(inputString);

  if (!execResult) return false;

  const [delimiterDefinition, customDelimiter] = execResult;

  // 커스텀 구분자 정의 구문 제거 및 실제 계산을 할 문자열 추출
  const contentString = inputString.replace(delimiterDefinition, "");

  return { customDelimiter, contentString };
};

export default parseCustomDelimiter;
