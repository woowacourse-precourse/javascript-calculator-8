import { Console } from "@woowacourse/mission-utils";

class ParseError extends Error {
  constructor(message) {
    super(message.startsWith('[ERROR]') ? message : `[ERROR] ${message}`);
    this.name = 'ParseError';
  }
}

const sum = (input) => {
  if (input.length === 0) return 0
}


const parse = ( input ) => {

  if (typeof input !== 'string') {
    throw new ParseError('입력은 문자열이어야 합니다');
  }

  if (input === '') {
    return { delimiter: /[,:]/, body: 0, tokens: [], numbers: [] };
  }

  let delimiter;
  let body = input;
  
  if (input.startsWith('//')){

    const startedNumberIdx = input.indexOf(`\n`);
    if(startedNumberIdx === -1) { throw new ParseError('커스텀 구분자 형식이 올바르지 않습니다')}

    const custom = input.slice(2, nlIdx);
    if (custom.length !== 1) throw new ParseError('커스텀 구분자는 한 글자여야 합니다.');

    delimiter = new RegExp((input.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')));
    body = normalized.slice(nlIdx + 1);

    body = input.slice(nlIdx + 1);
  

  }  else {
  delimiter = /[,:]/;
  }

  const tokens = body.split(delimiter).map((t) => t.trim());
  const numbers = tokens.filter((t) => t.length > 0).map((t) => Number(t));

  return { delimiter, body, tokens, numbers };
}

class App {
  async run() {


    const input = await Console.readLineAsync()

    const result = parse(input.body)

    Console.print(`입력값 확인 : ${result}`)
    

  }
}

export default App;
