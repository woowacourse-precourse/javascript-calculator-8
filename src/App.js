import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const input = await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');
      const result = this.add(input);
      Console.print(`결과 : ${result}`);
    } catch (error) {
      const message = error?.message ?? '[ERROR] 알 수 없는 오류가 발생했습니다.';
      Console.print(message);
    }
  }

  add(input) {
    if (input == null) {
      return 0;
    }

    const text = String(input).replace(/\s+/g, '');
    if (text === '') {
      return 0;
    }

    const { separators, numbers } = this.#parse(text);
    const tokens = this.#split(numbers, separators);

    return 0;
  }

  #parse(text) {
    if (text.startsWith('//')) {
      return this.#parseWithCustomSeparator(text);
    }

    return {
      separators: [',', ':'],
      numbers: text,
    }
  }

  #parseWithCustomSeparator(text) {
    const lineBreakIndex = text.indexOf('\n');

    if (lineBreakIndex === -1) {
      throw new Error('[ERROR] 커스텀 구분자 형식이 올바르지 않습니다.');
    }

    const customSeparator = text.substring(2, lineBreakIndex);

    if (customSeparator.length !== 1) {
      throw new Error('[ERROR] 커스텀 구분자는 단일 문자만 가능합니다.');
    }

    const numbers = text.substring(lineBreakIndex + 1);

    return {
      separators: [',', ':', customSeparator],
      numbers,
    };
  }

  #split(text, separators) {
    if (text === '') {
      return [];
    }

    const escapedSeparators = separators.map((separator) =>
        separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    const pattern = new RegExp(`[${escapedSeparators.join('')}]`);

    return text.split(pattern).filter((token) => token !== '');
  }
}

export default App;
