export class Separator {
  static parse(rawInput) {
    const separator = [",", ":"]; // 기본 구분자
    const customSeparators = [...rawInput.matchAll(/\/\/(.+?)\\n/g)].map(
      (m) => m[1]
    ); // 커스텀 구분자
    if (customSeparators.length) {
      separator.push(...customSeparators);
    }
    // 숫자 부분 추출
    const numStrs = rawInput.replace(/\/\/(.+?)\\n/, "");
    return { separator, numStrs };
  }
}
