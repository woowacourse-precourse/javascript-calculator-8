import { CUSTOM_DELIMITER_PATTERN } from '../constants/index.js';

class DelimiterPrefixRemover {
  removePrefix(string) {
    return string.replace(CUSTOM_DELIMITER_PATTERN, '');
  }
}

export default DelimiterPrefixRemover;
