import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const input = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');
      const result = this.calculate(input);
      Console.print(`결과 : ${result}`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error ?? '');
      const out = msg.startsWith('[ERROR]') ? msg : `[ERROR] ${msg}`;
      Console.print(out);
      throw new Error(out); 
    }
  }

  calculate(raw) {
    if (raw === '') return 0;

    let input = raw.trim().replace(/\\n/g, '\n');

    // 커스텀 구분자
    const m = input.match(/^\/\/(.)\n([\s\S]*)$/);
    if (m) {
      const [, delimiter, numbersPart] = m;
      return this.sum(numbersPart.split(delimiter));
    }

    // 기본 구분자
    return this.sum(input.split(/,|:/));
  }

  sum(tokens) {
    const nums = tokens.map((t) => {
      if (t === '') throw new Error('[ERROR] 빈 값은 허용되지 않습니다.');
      if (isNaN(t)) throw new Error('[ERROR] 숫자가 아닌 값이 포함되어 있습니다.');
      const num = Number(t);
      if (num < 0) throw new Error('[ERROR] 음수는 허용되지 않습니다.');
      return num;
    });
    return nums.reduce((sum, num) => sum + num, 0);
  }
}

export default App;