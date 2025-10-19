import {Evaluator} from './evaluator.js';
import {defaultGrammar} from './grammar.js';
import {DefaultParser} from './parser.js';
import {defaultLexingRule, defaultNumberPolicy} from './rules.js';
import {SemanticAnalyzer} from './semantic.js';
import {DefaultTokenizer} from './tokenizer.js';

/**
 * 순수 함수: 입력 문자열을 받아 최종 숫자 결과를 반환한다.
 * - 콘솔 I/O 없음
 * - process.exit 호출 없음
 * - 에러는 그대로 throw (상위에서 포맷팅/출력)
 * @param {string} input
 * @returns {number}
 */
export function calculate(input) {
  const tokenizer = new DefaultTokenizer();
  const tokens =
      tokenizer.tokenize(input, defaultLexingRule, defaultNumberPolicy);

  const parser = new DefaultParser();
  const program = parser.parse(tokens, defaultGrammar);

  const analyzer = new SemanticAnalyzer();
  analyzer.analyze(program);

  const evaluator = new Evaluator();
  const result = evaluator.evaluate(program);

  return result;
}
