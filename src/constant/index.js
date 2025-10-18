export const BASIC_SEPARATORS = [',', ':'];

export const CUSTOM_SEPARATOR_PATTERN = /\/\/(.*?)\\n/;

export const INPUT_MESSAGE = '덧셈할 문자열을 입력해 주세요.\n';

export const OUTPUT_MESSAGE = '결과 :';

export const ERROR_MESSAGE = {
  INVALID_SEPARATOR_POSITION: '[ERROR] 올바르지 않은 형식입니다.',
  EMPTY_SEPARATOR: '[ERROR] 커스텀 구분자는 비어있을 수 없습니다.',
  NUMERIC_SEPARATOR: '[ERROR] 커스텀 구분자에 숫자가 포함될 수 없습니다.',
  INVALID_NUMBER: '[ERROR] 문자열은 양수만 입력 가능합니다.',
};
