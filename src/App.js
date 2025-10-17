import { MissionUtils } from "@woowacourse/mission-utils";

const ERROR_PREFIX = "[ERROR]";

function escapeRegex(ch) {
  return ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeNewlines(s) {
  return s.replace(/\\n/g, "\n");
}

function tokenize(input) {
  if (input === "") return [];
  const norm = normalizeNewlines(input);

  const m = norm.match(/^\/\/(.)\n([\s\S]*)$/);
  if (m) {
    const delim = new RegExp(escapeRegex(m[1]));
    return m[2].split(delim);
  }
  return norm.split(/,|:/);
}

function calculate(input) {
  if (input === "") return 0;

  const tokens = tokenize(input);
  if (tokens.length === 0) return 0;

  const nums = tokens.map((t) => {
    if (t === "") throw new Error(`${ERROR_PREFIX} 잘못된 입력`);
    if (!/^-?\d+$/.test(t)) throw new Error(`${ERROR_PREFIX} 잘못된 입력`);
    const n = Number(t);
    if (Number.isNaN(n)) throw new Error(`${ERROR_PREFIX} 잘못된 입력`);
    if (n < 0) throw new Error(`${ERROR_PREFIX} 음수 불가`);
    return n;
  });

  return nums.reduce((a, b) => a + b, 0);
}

export default class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
    try {
      const result = calculate(input);
      MissionUtils.Console.print(`결과 : ${result}`);
      return result;
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : `${ERROR_PREFIX} 알 수 없는 오류`;
      MissionUtils.Console.print(msg);
      throw new Error(msg);
    }
  }
}

export { calculate };
