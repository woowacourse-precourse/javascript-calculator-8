// 상수들을 모아놓은 모듈
// 계산기 관련 상수들을 정의

export const DELIMITERS = {
  COMMA: ',',
  COLON: ':',
  CUSTOM_PREFIX: '//',
  CUSTOM_END: '\n'
};

export const ERROR_MESSAGES = {
  NEGATIVE_NUMBER: '[ERROR] 음수는 허용되지 않습니다.',
  INVALID_INPUT: '[ERROR] 잘못된 입력 형식입니다.',
  EMPTY_INPUT: '[ERROR] 빈 문자열은 입력할 수 없습니다.'
};
