import { Console } from "@woowacourse/mission-utils";
import { validateTokens } from './lib/validator.js';

class ParseError extends Error {
  constructor(message) {
    super(message.startsWith('[ERROR]') ? message : `[ERROR] ${message}`);
    this.name = 'ParseError';
  }
}

const escape = (v) => v.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');

const parse = ( input ) => {

  if (typeof input !== 'string') {
    throw new ParseError('입력은 문자열이어야 합니다');
  }

  const normalized = input.replace(/\r/g, '');


  if (normalized === '') {
    return { delimiter: /[,:]/, body: '', tokens: [], numbers: [] };
  }

  let delimiter;
  let body = normalized;
  
  if (normalized.startsWith('//')){

    let startedNumberIdx = normalized.indexOf(`\\n`);
    let skip = 2;
    if (startedNumberIdx === -1) {
      startedNumberIdx = normalized.indexOf('\n');
      skip = 1;
    }
    if(startedNumberIdx === -1) { throw new ParseError('커스텀 구분자 형식이 올바르지 않습니다')}

    const custom = normalized.slice(2, startedNumberIdx);
    if (custom.length !== 1) throw new ParseError('커스텀 구분자는 한 글자여야 합니다.');

    delimiter = new RegExp(`[${escape(custom)}]`);
    body = normalized.slice(startedNumberIdx + skip);  

  } else {
    delimiter = /[,:]/;
  }

  const tokens = body.split(delimiter).map((t) => t.trim());
  const numbers = tokens.filter((t) => t.length > 0).map(Number);

  return { delimiter, body, tokens, numbers };
}

class App {
  async run() {


    const input = await Console.readLineAsync()

    const { tokens, numbers } = parse(input);
    validateTokens(tokens)


    const sum = numbers.reduce((a,b) => a + b, 0)


    Console.print(`결과 : ${sum}`)
    

  }
}

export default App;
