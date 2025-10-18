export const TokenType = Object.freeze({
  NUMBER: 'NUMBER',
  DELIM: 'DELIM',
  EOF: 'EOF',
});

export class CalculatorError extends Error {
  constructor(message) {
    super(message.startsWith('[ERROR]') ? message : `[ERROR] ${message}`);
    this.name = 'CalculatorError';
  }
}
