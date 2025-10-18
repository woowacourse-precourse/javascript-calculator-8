import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const input = await Console.readLineAsync(
        '덧셈할 문자열을 입력해 주세요.\n',
      );

      if (input === null || input === undefined || input === '') {
        Console.print('결과 : 0');
        return;
      }

      const { delimiters, body } = this.parseInput(input);

      const tokens = this.splitByDelimiters(body, delimiters);

      const numbers = tokens.map(this.toNumberStrict);
      this.validateNumbers(numbers);

      const sum = numbers.reduce((acc, n) => acc + n, 0);

      Console.print(`결과 : ${sum}`);
    } catch (err) {
      const known = err?.message ?? '';
      const msg = known.startsWith('[ERROR]')
        ? known
        : `[ERROR] ${known || '알 수 없는 오류가 발생했습니다.'}`;
      Console.print(msg);
    }
  }

  parseInput(input) {
    const match = input.match(/^\/\/(.+)\n([\s\S]*)$/);
    if (match) {
      const delimiterSpec = match[1];
      const body = match[2];

      if (!delimiterSpec) {
        throw new Error('[ERROR] 커스텀 구분자가 비어 있습니다.');
      }
      return { delimiters: [delimiterSpec], body };
    }

    return { delimiters: [',', ':'], body: input };
  }

  splitByDelimiters(text, delims) {
    const escaped = delims.map(this.escapeForRegex);
    const pattern = new RegExp(escaped.join('|'), 'g');
    const tokens = text.split(pattern);

    if (tokens.length === 0 || tokens.some((t) => t === '')) {
      throw new Error('[ERROR] 잘못된 구분자 사용입니다.');
    }
    return tokens;
  }

  escapeForRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  toNumberStrict(str) {
    const trimmed = String(str).trim();
    if (trimmed === '' || !/^-?\d+$/.test(trimmed)) {
      throw new Error('[ERROR] 유효한 숫자가 아닙니다.');
    }
    return Number(trimmed);
  }

  validateNumbers(nums) {
    for (const n of nums) {
      if (Number.isNaN(n)) throw new Error('[ERROR] 유효한 숫자가 아닙니다.');
      if (n < 0) throw new Error('[ERROR] 음수는 허용되지 않습니다.');
    }
  }
}

export default App;
