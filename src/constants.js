// 에러 메시지: “[ERROR] 에러 내용”

export const ERROR_MESSAGES = {
    NOT_NUMBER: "[ERROR] 숫자를 입력해주세요.",
    NOT_POSITIVE: "[ERROR] 양수를 입력해주세요.",
    INVALID_CUSTOM: "[ERROR] 커스텀 구분자 형식이 올바르지 않습니다.",
    INVALID_MIXED_DELIMITER: "[ERROR] 구분자가 올바르지 않습니다.",
    UNKNOWN: "[ERROR] 알 수 없는 에러가 발생했습니다.",
};

// 기본 구분자(쉼표, 콜론)에 대한 정규식
export const DEFAULT_SEPARATOR = /,|:/;

// 이후 커스텀 구분자 포맷 파싱에 사용할 키워드
export const CUSTOM_PREFIX = "//";
export const NEWLINE = "\n";
