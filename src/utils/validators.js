import ERROR_MESSAGES from '../constants/errorMessages.js';

export function validatePositive(number) {
  if (number <= 0) {
    throw new Error(ERROR_MESSAGES.NEGATIVE_NOT_ALLOWED);
  }
}

export function validateNumericValue(string) {
  if (isNaN(string)) {
    throw new Error(ERROR_MESSAGES.NON_NUMERIC_NOT_ALLOWED);
  }
}

export function validateInputFormat(string) {
  const CUSTOM_DELIMITER = /\/\/(.?)\\n/;
  const POSITIVE_NUMBER = '[1-9]\\d*';
  const BASE_DELIMITERS = '[,:]';
  const PATTERN = `^(?:${CUSTOM_DELIMITER.source})?(?:${POSITIVE_NUMBER}(?:(?:${BASE_DELIMITERS}|\\1)${POSITIVE_NUMBER})*)?$`;

  if (!new RegExp(PATTERN).test(string)) {
    throw new Error(ERROR_MESSAGES.INVALID_INPUT_FORMAT);
  } else if (
    CUSTOM_DELIMITER.test(string) &&
    string.replace(CUSTOM_DELIMITER, '') === ''
  ) {
    throw new Error(ERROR_MESSAGES.INVALID_INPUT_FORMAT);
  }
}
