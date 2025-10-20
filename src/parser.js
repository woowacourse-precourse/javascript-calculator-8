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

    // sep이 기본 구분자(, 또는 :)면 혼용으로 보지 않고 ,|: 모두 허용
    if (sep === "," || sep === ":") {
      return body.split(DEFAULT_SEPARATOR).map((s) => s.trim());
    }

    // sep이 기본 구분자가 아니면 본문에 , 또는 : 가 섞이면 에러
    if (body.includes(",") || body.includes(":")) {
      throw new Error(ERROR_MESSAGES.INVALID_MIXED_DELIMITER);
    }

    return body.split(sep).map((s) => s.trim());
  }

  // 기본 구분자 모드
  return input.split(DEFAULT_SEPARATOR).map((s) => s.trim());
}