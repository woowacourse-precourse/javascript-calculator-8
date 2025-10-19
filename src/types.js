export const TokenType = Object.freeze({
  NUMBER: 'NUMBER',
  PLUS_DELIM: 'PLUS_DELIM',
  MINUS_DELIM: 'MINUS_DELIM',
  MUL_DELIM: 'MUL_DELIM',
  DIV_DELIM: 'DIV_DELIM',
  EOF: 'EOF',
});

export class CalculatorError extends Error {
  constructor(message) {
    super(message.startsWith('[ERROR]') ? message : `[ERROR] ${message}`);
    this.name = 'CalculatorError';
  }
}
