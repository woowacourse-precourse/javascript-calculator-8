import { ERROR_MESSAGE } from "./constant.js";

export default class Valid {
  static isEmpty(input) {
    return !input || input.trim() === "";
  }

  static isString(input) {
    if (typeof input !== "string") {
      throw new Error(ERROR_MESSAGE.PREFIX + ERROR_MESSAGE.INVALID_IS_NOT_STRING);
    }
  }

  static checkSeparator(input, allowedSeparators) {
    for (const char of input) {
      if (/[a-zA-Z]/.test(char)) continue;
      if (!allowedSeparators.includes(char) && !/[0-9\n]/.test(char)) {
        throw new Error(ERROR_MESSAGE.PREFIX + ERROR_MESSAGE.INVALID_SEPERATOR + ` (${char})`);
      }
    }
  }

  static checkNumber(tokens) {
    tokens.forEach((t) => {
      const num = Number(t);
      if (isNaN(num)) {
        throw new Error(ERROR_MESSAGE.PREFIX + `${ERROR_MESSAGE.NOT_NUMBER}: ${t}`);
      }
      if (num < 0) {
        throw new Error(ERROR_MESSAGE.PREFIX + `${ERROR_MESSAGE.NEGATIVE_NUMBER}: ${t}`);
      }
    });
  }
}
