import {CalculatorError} from './types.js';

function normalizeDebugNewlines(str) {
  return typeof str === 'string' ? str.replace(/\\n/g, '\n') : str;
}


export class DefaultTokenizer {
  /**
   * 헤더를 파싱하여 본문과 구분자 집합을 반환
   * @param {string} input
   * @param {object} lexing - defaultLexingRule
   * @returns {{
   *   body: string,
   *   delimiters: { '+': string[], '-': string[], '*': string[], '/': string[]
   * }
   * }}
   */
  parseHeader(input, lexing) {
    const normalized = normalizeDebugNewlines(input);

    const headerRegex = lexing.customHeaderPattern;
    const headers = [];
    let rest = normalized;

    for (let i = 0; i < 4; i++) {
      const m = rest.match(headerRegex);
      if (!m) break;
      headers.push(m[1]);
      rest = rest.slice(m[0].length);
    }

    const forbidden = Array.isArray(lexing.forbiddenDelimiterChars) ?
        lexing.forbiddenDelimiterChars :
        [];

    const hasInternalDuplicates = (str) => {
      const seen = new Set();
      for (const ch of str) {
        if (seen.has(ch)) return true;
        seen.add(ch);
      }
      return false;
    };
    const toSet = (arrOrStr) => {
      const set = new Set();
      for (const ch of arrOrStr) set.add(ch);
      return set;
    };
    const intersectionNonEmpty = (a, b) => {
      for (const ch of a)
        if (b.has(ch)) return true;
      return false;
    };

    for (const h of headers) {
      for (const ch of h) {
        if (forbidden.includes(ch)) {
          throw new CalculatorError('구분자로 "."는 사용할 수 없습니다.');
        }
      }
    }

    if (headers.length === 0) {
      return {
        mode: 'BASIC',
        body: normalized,
        delimiters: {
          '+': [...lexing.sumDelimiters],
          '-': [],
          '*': [],
          '/': [],
        },
      };
    }

    if (headers.length === 1) {
      const customStr = headers[0];
      if (hasInternalDuplicates(customStr)) {
        throw new CalculatorError('중복된 구분자가 정의되었습니다.');
      }
      const baseSet = toSet(lexing.sumDelimiters);
      const customSet = toSet(customStr);
      if (intersectionNonEmpty(baseSet, customSet)) {
        throw new CalculatorError('중복된 구분자가 정의되었습니다.');
      }

      return {
        mode: 'BASIC_CUSTOM',
        body: rest,
        delimiters: {
          '+': [...lexing.sumDelimiters, ...customStr],
          '-': [],
          '*': [],
          '/': [],
        },
      };
    }

    if (headers.length === 4) {
      const plusStr = headers[0];
      const minusStr = headers[1];
      const mulStr = headers[2];
      const divStr = headers[3];

      if (hasInternalDuplicates(plusStr) || hasInternalDuplicates(minusStr) ||
          hasInternalDuplicates(mulStr) || hasInternalDuplicates(divStr)) {
        throw new CalculatorError('중복된 구분자가 정의되었습니다.');
      }

      const plusSet = toSet(plusStr);
      const minusSet = toSet(minusStr);
      const mulSet = toSet(mulStr);
      const divSet = toSet(divStr);

      if (intersectionNonEmpty(plusSet, minusSet) ||
          intersectionNonEmpty(plusSet, mulSet) ||
          intersectionNonEmpty(plusSet, divSet) ||
          intersectionNonEmpty(minusSet, mulSet) ||
          intersectionNonEmpty(minusSet, divSet) ||
          intersectionNonEmpty(mulSet, divSet)) {
        throw new CalculatorError('중복된 구분자가 정의되었습니다.');
      }

      const baseSet = toSet(lexing.sumDelimiters);
      if (intersectionNonEmpty(baseSet, plusSet)) {
        throw new CalculatorError('중복된 구분자가 정의되었습니다.');
      }

      return {
        mode: 'EXTENDED',
        body: rest,
        delimiters: {
          '+': [...lexing.sumDelimiters, ...plusStr],
          '-': [...minusStr],
          '*': [...mulStr],
          '/': [...divStr],
        },
      };
    }

    throw new CalculatorError('확장 헤더는 0, 1, 또는 4줄이어야 합니다.');
  }

  /**
   * 입력 문자열을 토큰 배열로 변환합니다.
   *
   * 동작 개요:
   * - 헤더(parseHeader)로 구분자 집합을 해석한 뒤, 본문(body)을 순차 스캔해
   * 토큰을 생성합니다.
   * - 내부 공백(whitespaceRegex)은 모두 무시합니다.
   * - 숫자(NUMBER): 양수/0, 실수 허용. 음수·과학표기·선행/후행/다중 소수점은
   * numberPolicy.numberRegex로 재검증하여 에러 처리합니다.
   * - 구분자(DELIM 계열):
   *   - 확장 모드: 헤더 4줄에서 정의된 '+', '-', '*', '/' 각 단계의 문자들을
   * 별도의 토큰 타입으로 토큰화합니다. 예) PLUS_DELIM, MINUS_DELIM, MUL_DELIM,
   * DIV_DELIM
   *
   * @param {string} input - 원본 입력 문자열
   * @param {object} lexing - defaultLexingRule (sum/whitespace/forbidden 등
   *     규칙)
   * @param {object} numberPolicy - defaultNumberPolicy (숫자 허용 규칙)
   * @returns {Array<{type:string, lexeme:string, value?:number, pos:number}>}
   *     생성된 토큰 배열
   */
  tokenize(input, lexing, numberPolicy) {
    const {body, delimiters} = this.parseHeader(input, lexing);

    const isExtended = (delimiters['-']?.length || 0) +
            (delimiters['*']?.length || 0) + (delimiters['/']?.length || 0) >
        0;

    const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const toRegex = chars =>
        (chars?.length ? new RegExp(chars.map(escape).join('|')) : null);

    const plusRx = toRegex(delimiters['+']);
    const minusRx = isExtended ? toRegex(delimiters['-']) : null;
    const mulRx = isExtended ? toRegex(delimiters['*']) : null;
    const divRx = isExtended ? toRegex(delimiters['/']) : null;

    const tokens = [];
    let i = 0;

    while (i < body.length) {
      const ws = body.slice(i).match(lexing.whitespaceRegex);
      if (ws && ws.index === 0) {
        i += ws[0].length;
        continue;
      }

      if (plusRx) {
        const m = body.slice(i).match(plusRx);
        if (m && m.index === 0) {
          tokens.push({type: 'PLUS_DELIM', lexeme: m[0], pos: i});
          i += m[0].length;
          continue;
        }
      }
      if (minusRx) {
        const m = body.slice(i).match(minusRx);
        if (m && m.index === 0) {
          tokens.push({type: 'MINUS_DELIM', lexeme: m[0], pos: i});
          i += m[0].length;
          continue;
        }
      }
      if (mulRx) {
        const m = body.slice(i).match(mulRx);
        if (m && m.index === 0) {
          tokens.push({type: 'MUL_DELIM', lexeme: m[0], pos: i});
          i += m[0].length;
          continue;
        }
      }
      if (divRx) {
        const m = body.slice(i).match(divRx);
        if (m && m.index === 0) {
          tokens.push({type: 'DIV_DELIM', lexeme: m[0], pos: i});
          i += m[0].length;
          continue;
        }
      }

      const seg = body.slice(i);
      let numRegex;
      if (numberPolicy.allowNegative) {
        numRegex =
            numberPolicy.allowFloat ? /^[+-]?\d+(?:\.\d+)?/ : /^[+-]?\d+/;
      } else {
        numRegex =
            numberPolicy.allowFloat ? /^[+]?(\d+(?:\.\d+)?)/ : /^[+]?(\d+)/;
      }

      const mnum = seg.match(numRegex);
      if (mnum && mnum.index === 0) {
        const lexeme = mnum[0];
        if (!numberPolicy.numberRegex.test(lexeme))
          throw new CalculatorError(`잘못된 숫자 형식: "${lexeme}" (pos ${i})`);
        tokens.push({type: 'NUMBER', lexeme, value: Number(lexeme), pos: i});
        i += lexeme.length;
        continue;
      }

      throw new CalculatorError(`허용되지 않은 문자 "${body[i]}" (pos ${i})`);
    }

    tokens.push({type: 'EOF', lexeme: '', pos: i});
    return tokens;
  }
}
