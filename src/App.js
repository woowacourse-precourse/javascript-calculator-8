import {Console} from '@woowacourse/mission-utils';
import {defaultGrammar} from './grammar.js';
import {DefaultParser} from './parser.js';
import {defaultLexingRule, defaultNumberPolicy} from './rules.js';
import {DefaultTokenizer} from './tokenizer.js';

class App {
  async run() {
    const input =
        await Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

    try {
      const tokenizer = new DefaultTokenizer();
      const tokens =
          tokenizer.tokenize(input, defaultLexingRule, defaultNumberPolicy);

      const parser = new DefaultParser();
      const astProgram = parser.parse(tokens, defaultGrammar);

      Console.print('결과 : ' + JSON.stringify(astProgram));
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (!msg.startsWith('[ERROR]')) {
        Console.print(`[ERROR] ${msg}`);
      } else {
        Console.print(msg);
      }
    }
  }
}

export default App;
