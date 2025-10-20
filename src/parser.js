import {
  ERROR_MESSAGES,
  DEFAULT_SEPARATOR,
  CUSTOM_PREFIX,
  NEWLINE,
} from "./constants.js";

// 입력 문자열을 토큰(string[])으로 변환
export function parseTokens(input) {
  // 커스텀 구분자 모드: // 로 시작
  if (input.startsWith(CUSTOM_PREFIX)) {
    const nlIdx = input.indexOf(NEWLINE);
    if (nlIdx === -1) {
      throw new Error(ERROR_MESSAGES.INVALID_CUSTOM);
    }

    const sep = input.slice(2, nlIdx);   // 구분자
    const body = input.slice(nlIdx + 1); // 본문
    if (sep.length === 0) {
      throw new Error(ERROR_MESSAGES.INVALID_CUSTOM);
    }

    // ✅ 정책: 커스텀 모드에서는 "오직 sep만" 허용 (명시적 규칙 우선)
    // 기본 구분자 후보(, :) 중에서 sep가 아닌 문자가 body에 있으면 에러
    const forbiddenDefaults = [",", ":"].filter((d) => d !== sep);
    if (forbiddenDefaults.some((d) => body.includes(d))) {
      throw new Error(ERROR_MESSAGES.INVALID_MIXED_DELIMITER);
    }

    return body.split(sep).map((s) => s.trim());
  }

  // 기본 구분자 모드
  return input.split(DEFAULT_SEPARATOR).map((s) => s.trim());
}