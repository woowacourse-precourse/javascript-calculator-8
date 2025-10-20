const DEFAULT_DELIMS = [",", ":"];

function escapeRegexChar(ch) {
  return ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseDelimiterAndBody(input) {
  if (input.startsWith("//")) {
    const realNewlineIdx = input.indexOf("\n");
    const literalNewlineIdx = input.indexOf("\\n");

    let idx = -1;
    let useLiteral = false;

    if (realNewlineIdx !== -1) {
      idx = realNewlineIdx;
    } else if (literalNewlineIdx !== -1) {
      idx = literalNewlineIdx;
      useLiteral = true;
    }

    if (idx === -1) {
      throw new Error("[ERROR] 커스텀 구분자 뒤에 줄바꿈(\\n)이 필요합니다.");
    }
    const delim = input.slice(2, idx);
    if (!delim || delim.length !== 1) {
      throw new Error(
        "[ERROR] 커스텀 구분자는 '//'와 '\\n' 사이의 문자 1개만 사용할 수 있습니다."
      );
    }

    const body = useLiteral ? input.slice(idx + 2) : input.slice(idx + 1);

    // 커스텀 구분자가 존재할 때
    return { delims: [delim], body };
  }
  // 커스텀 구분자가 없을 때
  return { delims: DEFAULT_DELIMS, body: input };
}

function splitTokens(body, delims) {
  if (body === "") return [];
  const escaped = delims.map(escapeRegexChar).join("");
  const re = new RegExp(`[${escaped}]`, "g");
  const raw = body.split(re).map((t) => t.trim());

  // split으로 나눈 결과가 유효한지 검사
  if (raw.some((t) => t === "")) {
    throw new Error("[ERROR] 구분자 사이에 숫자가 비어있습니다.");
  }
  return raw;
}

function toPositiveIntegers(tokens) {
  return tokens.map((t) => {
    // 정규식 검사
    if (!/^\d+$/.test(t)) {
      throw new Error("[ERROR] 숫자 이외의 값이 포함되어 있습니다.");
    }
    // 숫자 변환 및 음수/0 검사
    const num = Number(t);
    if (num <= 0) {
      throw new Error("[ERROR] 0 또는 음수는 허용되지 않습니다.");
    }
    return num;
  });
}

export function add(input) {
  const trimmed = (input ?? "").trim();
  if (trimmed === "") return 0;

  const { delims, body } = parseDelimiterAndBody(trimmed);

  const tokens = splitTokens(body, delims);

  const numbers = toPositiveIntegers(tokens);

  // 합산
  return numbers.reduce((acc, n) => acc + n, 0);
}
