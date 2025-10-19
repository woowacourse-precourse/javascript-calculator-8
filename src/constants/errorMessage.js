// 에러 메시지 상수
export const ERROR_MESSAGES = {
  NULL_OR_UNDEFINED: "[ERROR] 입력값이 null 또는 undefined입니다.",
  INVALID_INPUT_TYPE: "[ERROR] 입력값은 문자열이어야 합니다.",
  MISSING_CUSTOM_SEPARATOR_FORMAT:
    "[ERROR] 커스텀 구분자 형식이 올바르지 않습니다. (\\n 누락)",
  EMPTY_CUSTOM_SEPARATOR: "[ERROR] 커스텀 구분자는 비어있을 수 없습니다.",
  START_WITH_SEPARATOR: "[ERROR] 구분자로 시작할 수 없습니다.",
  END_WITH_SEPARATOR: "[ERROR] 구분자로 끝날 수 없습니다.",
  CONTINUED_SEPARATOR: "[ERROR] 연속된 구분자가 있습니다.",
  CONTAIN_SPACE: "[ERROR] 공백이 포함되어 있습니다.",
  CANNOT_CONVERT_TO_NUMBER: "[ERROR] 숫자로 변환할 수 없는 값입니다.",
  NOT_POSITIVE_NUMBER: "[ERROR] 양수만 입력 가능합니다.",
};
