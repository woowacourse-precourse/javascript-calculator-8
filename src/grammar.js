export const defaultGrammar = {
  decideMode(bodyLexemesOrTokens) {
    const hasExprOps = Array.isArray(bodyLexemesOrTokens) ?
        bodyLexemesOrTokens.some(
            t => t.type === 'MINUS_DELIM' || t.type === 'MUL_DELIM' ||
                t.type === 'DIV_DELIM',
            ) :
        /[*/-]/.test(String(bodyLexemesOrTokens));

    return hasExprOps ? 'expr' : 'sum';
  },
};
