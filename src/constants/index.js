export const PROMPT_MESSAGES = Object.freeze({
  REQUEST_INPUT: '덧셈할 문자열을 입력해 주세요.',
});

export const ERROR_MESSAGES = Object.freeze({
  INVALID_INPUT_FORMAT: '[ERROR] 입력 형식이 유효하지 않습니다.',
  NEGATIVE_NOT_ALLOWED: '[ERROR] 음수는 입력할 수 없습니다.',
  NON_NUMERIC_NOT_ALLOWED: '[ERROR] 숫자가 아닌 값은 입력할 수 않습니다.',
});

export const CUSTOM_DELIMITER_PATTERN = /^\/\/(.)\\n/;
