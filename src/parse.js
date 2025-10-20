const DEFAULT_DELIMS_STR = ',:';

export function chooseDelimiter(raw) {
  let s = String(raw ?? '').trim();

  // 빈 문자열
  if (s === '') {
    return { empty: true, delimiter: '' };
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

    return { empty: false, delimiter };
  }

  // 기본 구분자
  return { empty: false, delimiter: DEFAULT_DELIMS_STR };
}
