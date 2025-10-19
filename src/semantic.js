import {CalculatorError} from './types.js';

export class SemanticAnalyzer {
  /**
   * @param {{kind: 'Program', body: any}} program
   * @throws {CalculatorError}
   */
  analyze(program) {
    if (!program || program.kind !== 'Program') {
      throw new CalculatorError('프로그램 AST가 올바르지 않습니다.');
    }
    this.checkExpr(program.body);
  }

  /**
   * @param {any} node
   * @throws {CalculatorError}
   */
  checkExpr(node) {
    if (!node || typeof node !== 'object') {
      throw new CalculatorError('표현식 AST가 올바르지 않습니다.');
    }

    if (node.kind === 'NumberLiteral') {
      this.checkNumber(node.value);
      return;
    }

    if (node.kind === 'BinaryExpr') {
      this.checkExpr(node.left);
      this.checkExpr(node.right);

      if (node.op === '/') {
        const rhsConst = this.evalConst(node.right);
        if (rhsConst !== null && rhsConst === 0) {
          throw new CalculatorError('0으로 나눌 수 없습니다.');
        }
      }
      return;
    }

    throw new CalculatorError(`알 수 없는 AST 노드: ${String(node.kind)}`);
  }

  /**
   * NumberLiteral 값 정책 검증
   * - 유한한 Number
   * - 음수 금지 (양수/0만 허용)
   */
  checkNumber(v) {
    if (typeof v !== 'number' || !Number.isFinite(v)) {
      throw new CalculatorError('숫자 값이 유한한 Number가 아닙니다.');
    }
    if (v < 0) {
      throw new CalculatorError('음수는 허용되지 않습니다.');
    }
  }

  /**
   * 상수 서브트리면 계산하여 숫자 반환, 아니면 null
   * 괄호가 없고 연산은 이항 사칙연산만이므로 간단히 계산
   * @param {any} node
   * @returns {number|null}
   */
  evalConst(node) {
    if (node.kind === 'NumberLiteral') return node.value;
    if (node.kind === 'BinaryExpr') {
      const l = this.evalConst(node.left);
      const r = this.evalConst(node.right);
      if (l === null || r === null) return null;
      switch (node.op) {
        case '+':
          return l + r;
        case '-':
          return l - r;
        case '*':
          return l * r;
        case '/': {
          return r === 0 ? 0 : l / r;
        }
        default:
          return null;
      }
    }
    return null;
  }
}
