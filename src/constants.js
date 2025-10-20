// 기본 구분자
export const DEFAULT_DELIMITERS = [":", ","];

// 기본 구분자 유효성 검사 정규식
export const DEFAULT_DELIMITER_VALIDATION_PATTERN = /^[0-9\-.:,\s]+$/;
// 커스텀 구분자 유효성 검사 정규식
export const CUSTOM_DELIMITER_VALIDATION_PATTERN =
  "^\\/\\/(.+?)\\\\n\\d+(?:\\1\\d+)*$";
// 커스텀 구분자 추출용 정규식
export const CUSTOM_DELIMITER_EXTRACT_PATTERN = /^\/\/(.+)\\n(.+)$/;

// 사용자 입력 관련 메시지
export const INPUT_MESSAGES = Object.freeze({
  PROMPT: "덧셈할 문자열을 입력해 주세요.\n",
});

// 에러 메시지
export const ERROR_MESSAGES = Object.freeze({
  EMPTY_INPUT: "[ERROR] 입력값이 비어 있습니다. 계산할 문자열을 입력해주세요.",
  INVALID_DEFAULT_DELIMITER: "[ERROR] 잘못된 구분자 형식입니다.",
  INVALID_CUSTOM_DELIMITER: "[ERROR] 잘못된 커스텀 구분자 형식입니다.",
  INVALID_NUMBER:
    "[ERROR] 유효하지 않은 숫자가 포함되어 있습니다. 0 이상의 양수를 입력해주세요.",
});

// 출력 메시지
export const OUTPUT_MESSAGES = Object.freeze({
  RESULT: "결과 : ",
});
