const DEFAULT_DELIMS = [",", ":"];

function parseDelimiterAndBody(input) {
  if (input.startsWith("//")) {
    const idx = input.indexOf("\n");
    if (idx === -1) {
      throw new Error("[ERROR] 커스텀 구분자 뒤에 줄바꿈(\\n)이 필요합니다.");
    }
    const delim = input.slice(2, idx);
    if (!delim || delim.length !== 1) {
      throw new Error(
        "[ERROR] 커스텀 구분자는 '//'와 '\\n' 사이의 문자 1개만 사용할 수 있습니다."
      );
    }
    // 커스텀 구분자가 존재할 때
    return { delims: [delim], body: input.slice(idx + 1) };
  }
  // 커스텀 구분자가 없을 때
  return { delims: DEFAULT_DELIMS, body: input };
}

export function add(input) {
  const trimmed = (input ?? "").trim();
  if (trimmed === "") return 0;

  const { delims, body } = parseDelimiterAndBody(trimmed);
}
