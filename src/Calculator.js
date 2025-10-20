const Calculator = {
  add(input) {
    // 빈 문자열 처리
    if (input === "") return 0;

    // 커스텀 구분자 처리
    const headerMatch = input.match(/^\/\/(.)(?:\\n|\n)/);

    // 숫자 영역 추출 (헤더 존재시 헤더 이후부터, 없으면 전체 사용)
    const numbersPart = headerMatch
      ? input.slice(headerMatch[0].length)
      : input;

    // 구분자 정규식 (',', ':', 커스텀 구분자)
    const delimiterRegex = new RegExp(
      `[,:${
        headerMatch
          ? headerMatch[1].replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")
          : ""
      }]`
    );

    // 숫자 분리 (배열 변환)
    const values = numbersPart.split(delimiterRegex);

    // 숫자 합산
    return values.reduce((acc, cur) => acc + Number(cur), 0);
  },
};

export default Calculator;
