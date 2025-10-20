export function StringSplitor(input) {
  const str = String(input ?? "").trim();

  if (str === "") return [];

  let customSeparator = "";
  let numbersPart = str;

  if (str.startsWith("//")) {
    const normalized = str.replace(/\\n/g, "\n");
    const match = normalized.match(/^\/\/(.+)\r?\n(.*)$/);

    customSeparator = match[1];
    numbersPart = match[2];
  }

  const separators = [",", ":", customSeparator].filter(Boolean);
  const pattern = new RegExp(separators.map(escapeRegExp).join("|"));
  const tokens = numbersPart.split(pattern);
  return tokens.filter((t) => t !== "");
}
export function calculate(input) {
  const numbers = StringSplitor(input);

  if (numbers.length === 0) return 0;

  let sum = 0;
  for (const n of numbers) {
    if (!/^\d+$/.test(n)) {
      throw new Error(`[ERROR] 잘못된 숫자 입력: ${n}`);
    }

    const value = parseInt(n, 10);
    if (value < 0) {
      throw new Error("[ERROR] 음수는 입력할 수 없습니다.");
    }

    sum += value;
  }
  return sum;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
