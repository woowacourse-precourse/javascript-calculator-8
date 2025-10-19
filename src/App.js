import {Console} from '@woowacourse/mission-utils';

import {Evaluator} from './evaluator.js';
import {defaultGrammar} from './grammar.js';
import {DefaultParser} from './parser.js';
import {defaultLexingRule, defaultNumberPolicy} from './rules.js';
import {SemanticAnalyzer} from './semantic.js';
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
      const program = parser.parse(tokens, defaultGrammar);

      const analyzer = new SemanticAnalyzer();
      analyzer.analyze(program);

      const evaluator = new Evaluator();
      const result = evaluator.evaluate(program);

      Console.print('결과 : ' + formatNumber(result));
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

function formatNumber(n) {
  const rounded = Number.isFinite(n) ? Number(n) : n;
  return String(rounded);
}

export default App;
