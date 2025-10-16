import { CUSTOM_DELIMITER_REGEXP } from "./constants/delimiter.js";

const parseCustomDelimiter = (inputValue) => {
  const execResult = CUSTOM_DELIMITER_REGEXP.exec(inputValue);

  if (!execResult) return false;

  const customDelimiter = execResult[1];

  // 커스텀 구분자 정의 구문 제거 및 실제 계산을 할 문자열 추출
  const contentString = inputValue.replace(execResult[0], "");

  return { customDelimiter, contentString };
};

export default parseCustomDelimiter;
