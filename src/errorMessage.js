import {CalculatorError} from './types.js';

// 공통 에러 메시지 레퍼런스(필요 시 확장)
export const ERROR_MESSAGES = Object.freeze({
  DIVIDE_BY_ZERO: '0으로 나눌 수 없습니다.',
  INVALID_NUMBER: '숫자 값이 유한한 Number가 아닙니다.',
  NEGATIVE_NOT_ALLOWED: '음수는 허용되지 않습니다.',
  LEADING_TRAILING_DELIM: '선행/후행 구분자는 허용되지 않습니다.',
  CONSECUTIVE_DELIM: '구분자가 연속으로 존재합니다.',
});

/**
 * Error를 표준 포맷으로 문자열화한다.
 * - CalculatorError는 원문을 유지
 * - 기타 Error도 "[ERROR] ..."로 감싼다
 * @param {unknown} err
 * @returns {string}
 */
export function formatError(err) {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.startsWith('[ERROR]')) return msg;
  return `[ERROR] ${msg}`;
}

/**
 * 표준 메시지로 CalculatorError 생성 헬퍼
 * @param {keyof typeof ERROR_MESSAGES} key
 */
export function makeError(key) {
  return new CalculatorError(ERROR_MESSAGES[key]);
}
