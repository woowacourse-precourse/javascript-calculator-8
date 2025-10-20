const DEFAULT_DELIMS_STR = ',:';

// 입력 문자열에서 구분자를 선택하는 함수
export function chooseDelimiter(input) {
  const s = String(input ?? '').trim();

  // 빈 문자열
  if (s === '') {
    return { empty: true, delimiter: '', numbersPart: '' };
  }

  // 커스텀 구분자
  if (s.startsWith('//')) {
    const after = s.slice(2);
    const nl = after.indexOf('\\n');
    if (nl === -1) {
      throw new Error('[ERROR] 커스텀 구분자 선언 뒤에는 리터럴 \\n 이 필요합니다.');
    }

    const delimiter = after.slice(0, nl);
    if (delimiter.length === 0) {
      throw new Error('[ERROR] 커스텀 구분자가 비어 있습니다.');
    }

    const numbersPart = after.slice(nl + 2);
    return { empty: false, delimiter, numbersPart };
  }

  // 기본 구분자
  return { empty: false, delimiter: DEFAULT_DELIMS_STR, numbersPart: s };
}

// 문자열에서 숫자 추출
export function extractNumbers(input) {
  const { empty, delimiter, numbersPart } = chooseDelimiter(input);

  // 빈 문자열
  if (empty || numbersPart === '') return [];

  // 기본 구분자
  if (delimiter === DEFAULT_DELIMS_STR) {
    return numbersPart.split(/[,:]/);
  }

  // 커스텀 구분자
  return numbersPart.split(delimiter);
}
