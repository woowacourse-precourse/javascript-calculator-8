import { ERROR_MESSAGES } from '../constants';

export function validatePositive(number) {
  if (number < 0) {
    throw new Error(ERROR_MESSAGES.NEGATIVE_NOT_ALLOWED);
  }
}

export function validateNumericValue(string) {
  if (isNaN(string)) {
    throw new Error(ERROR_MESSAGES.NON_NUMERIC_NOT_ALLOWED);
  }
}
