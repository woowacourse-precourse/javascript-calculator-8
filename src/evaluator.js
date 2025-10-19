import {CalculatorError} from './types.js';

export class Evaluator {
  /**
   * @param {{kind:'Program', body:any}} program
   * @returns {number}
   */
  evaluate(program) {
    if (!program || program.kind !== 'Program') {
      throw new CalculatorError('프로그램 AST가 올바르지 않습니다.');
    }
    const result = this.evalExpr(program.body);

    if (typeof result !== 'number' || !Number.isFinite(result)) {
      throw new CalculatorError('평가 결과가 유효한 숫자가 아닙니다.');
    }

    return Object.is(result, -0) ? 0 : result;
  }

  /**
   * @param {any} node
   * @returns {number}
   */
  evalExpr(node) {
    if (!node || typeof node !== 'object') {
      throw new CalculatorError('표현식 AST가 올바르지 않습니다.');
    }

    if (node.kind === 'NumberLiteral') {
      return node.value;
    }

    if (node.kind === 'BinaryExpr') {
      const left = this.evalExpr(node.left);
      const right = this.evalExpr(node.right);

      switch (node.op) {
        case '+':
          return left + right;
        case '-':
          return left - right;
        case '*':
          return left * right;
        case '/': {
          if (right === 0) {
            throw new CalculatorError('0으로 나눌 수 없습니다.');
          }
          return left / right;
        }
        default:
          throw new CalculatorError(`알 수 없는 연산자: ${String(node.op)}`);
      }
    }

    throw new CalculatorError(`알 수 없는 AST 노드: ${String(node.kind)}`);
  }
}
