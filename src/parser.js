import {CalculatorError, TokenType} from './types.js';

export class DefaultParser {
  parse(tokens, grammar) {
    const bodyLexemes = tokens.map(t => t.lexeme).join('');
    const mode = grammar.decideMode(bodyLexemes);
    const body =
        mode === 'sum' ? this.parseSumExpr(tokens) : this.parseExpr(tokens);
    return {kind: 'Program', body};
  }

  parseSumExpr(tokens) {
    let i = 0;
    const at = (type) => tokens[i]?.type === type;
    const cur = () => tokens[i];
    const next = () => tokens[i++];
    const consume = (type, label) => {
      if (!at(type)) {
        throw new CalculatorError(
            `합산 문법 오류: ${label} 기대, pos ${cur()?.pos}`);
      }
      return next();
    };

    if (at(TokenType.EOF)) {
      return {kind: 'NumberLiteral', value: 0};
    }

    if (!at(TokenType.NUMBER)) {
      throw new CalculatorError(
          `합산 문법 오류: 첫 항목은 숫자여야 합니다. pos ${cur()?.pos}`);
    }

    let expr = {
      kind: 'NumberLiteral',
      value: consume(TokenType.NUMBER, 'NUMBER').value
    };

    while (true) {
      if (at(TokenType.MINUS_DELIM) || at(TokenType.MUL_DELIM) ||
          at(TokenType.DIV_DELIM)) {
        throw new CalculatorError(
            '합산 모드에서는 미정의 구분자가 사용되었습니다.');
      }
      if (!at(TokenType.PLUS_DELIM)) break;

      consume(TokenType.PLUS_DELIM, 'DELIM');

      if (at(TokenType.PLUS_DELIM)) {
        throw new CalculatorError('구분자가 연속으로 존재합니다.');
      }
      if (at(TokenType.EOF)) {
        throw new CalculatorError('선행/후행 구분자는 허용되지 않습니다.');
      }
      if (!at(TokenType.NUMBER)) {
        throw new CalculatorError(
            `합산 문법 오류: DELIM 뒤에는 숫자만 올 수 있습니다. pos ${
                cur()?.pos}`,
        );
      }

      const numTok = consume(TokenType.NUMBER, 'NUMBER');
      expr = {
        kind: 'BinaryExpr',
        op: '+',
        left: expr,
        right: {kind: 'NumberLiteral', value: numTok.value},
      };
    }

    if (!at(TokenType.EOF)) {
      throw new CalculatorError(
          `합산 문법 오류: DELIM 뒤에는 숫자만 올 수 있습니다. pos ${
              cur()?.pos}`,
      );
    }

    return expr;
  }

  parseExpr(tokens) {
    let i = 0;
    const output = [];
    const ops = [];

    const at = (type) => tokens[i]?.type === type;
    const cur = () => tokens[i];
    const next = () => tokens[i++];

    const isOpToken = (t) => t?.type === TokenType.PLUS_DELIM ||
        t?.type === TokenType.MINUS_DELIM || t?.type === TokenType.MUL_DELIM ||
        t?.type === TokenType.DIV_DELIM;

    const opLexeme = (t) => {
      switch (t.type) {
        case TokenType.PLUS_DELIM:
          return '+';
        case TokenType.MINUS_DELIM:
          return '-';
        case TokenType.MUL_DELIM:
          return '*';
        case TokenType.DIV_DELIM:
          return '/';
        default:
          throw new CalculatorError(
              `허용되지 않은 연산자 토큰 "${t.type}" (pos ${t.pos})`);
      }
    };

    const precedence = {'+': 1, '-': 1, '*': 2, '/': 2};

    let consumedAny = false;
    let prevWasValue = false;

    while (!at(TokenType.EOF)) {
      const t = cur();

      if (t.type === TokenType.NUMBER) {
        output.push(next());
        consumedAny = true;
        prevWasValue = true;
        continue;
      }

      if (isOpToken(t)) {
        const lex = opLexeme(t);

        if (!consumedAny) {
          throw new CalculatorError('선행/후행 구분자는 허용되지 않습니다.');
        }

        if (!prevWasValue) {
          throw new CalculatorError('구분자가 연속으로 존재합니다.');
        }

        while (ops.length) {
          const top = ops[ops.length - 1];
          if (!isOpToken(top)) break;
          const topLex = opLexeme(top);
          if (precedence[lex] <= precedence[topLex]) {
            const popped = ops.pop();
            output.push(
                {type: 'OP', lexeme: opLexeme(popped), pos: popped.pos});
          } else {
            break;
          }
        }

        ops.push(next());
        prevWasValue = false;
        consumedAny = true;
        continue;
      }

      throw new CalculatorError(
          `허용되지 않은 토큰 "${t.lexeme}" (pos ${t.pos})`);
    }

    if (consumedAny && !prevWasValue) {
      throw new CalculatorError('선행/후행 구분자는 허용되지 않습니다.');
    }

    while (ops.length) {
      const opTok = ops.pop();
      output.push({type: 'OP', lexeme: opLexeme(opTok), pos: opTok.pos});
    }

    const stack = [];
    for (const t of output) {
      if (t.type === TokenType.NUMBER) {
        stack.push({kind: 'NumberLiteral', value: t.value});
        continue;
      }
      if (t.type === 'OP') {
        const b = stack.pop();
        const a = stack.pop();
        if (!a || !b) {
          throw new CalculatorError('구분자가 연속으로 존재합니다.');
        }
        stack.push({kind: 'BinaryExpr', op: t.lexeme, left: a, right: b});
        continue;
      }
      throw new CalculatorError('RPN 변환 오류');
    }

    if (stack.length !== 1) {
      throw new CalculatorError('수식 평가 오류');
    }

    return stack[0];
  }
}
