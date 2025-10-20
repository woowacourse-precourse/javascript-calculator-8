class ValidationError extends Error {
  constructor(message) {
    super(message.startsWith('[ERROR]') ? message : `[ERROR] ${message}`);
    this.name = 'ValidationError';
  }
}

const hasEmptyToken = (tokens) => {
  return tokens.some((t) => t.length === 0);
}

const isPositiveIntegerString = (s) => {
  return /^[1-9]\d*$/.test(s);
}

export function validateTokens(tokens, { requireNonEmpty = false } = {}) {
  if (requireNonEmpty && tokens.length === 0) {
    throw new ValidationError('입력이 비어 있습니다.');
  }
  if (hasEmptyToken(tokens)) {
    throw new ValidationError('비어 있는 항목이 있습니다.');
  }
  for (const t of tokens) {
    if (!isPositiveIntegerString(t)) {
      throw new ValidationError('양의 정수만 입력할 수 있습니다.');
    }
  }
}

export { ValidationError };
