import validateStringInput from "./validators/validateStringInput.js";
import {
  CUSTOM_DELIMITER_REGEXP,
  CUSTOM_DELIMITER_DEFINITION_REPLACE_STRING,
} from "./constants/delimiter.js";

const extractCustomDelimiter = (inputString) => {
  validateStringInput(inputString);

  const execResult = CUSTOM_DELIMITER_REGEXP.exec(inputString);
  if (!execResult) return false;

  const [customDelimiterDefinition, customDelimiter] = execResult;

  // 커스텀 구분자 정의 구문 제거 및 실제 계산을 할 문자열 추출
  const contentString = inputString.replace(
    customDelimiterDefinition,
    CUSTOM_DELIMITER_DEFINITION_REPLACE_STRING
  );

  return { customDelimiter, contentString };
};

export default extractCustomDelimiter;
