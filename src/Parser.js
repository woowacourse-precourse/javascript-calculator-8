import Valid from "./Valid.js";
import { ERROR_MESSAGE } from "./constant.js";

export default class Parser {
  static parse(input) {
    if (Valid.isEmpty(input)) return [0];
    Valid.isString(input);

    input = input.replace(/\\n/g, "\n");

    const defaultSeparators = [",", ";"];
    let separators = [...defaultSeparators];
    let numbersPart = input;

    if (input.startsWith("//")) {
      const [customPart, numbers] = input.split("\n");
      if (!numbers) {
        throw new Error(ERROR_MESSAGE.PREFIX + ERROR_MESSAGE.INVALID_CUSTOM_FORMAT);
      }

      const customSeparators = customPart.slice(2).split("");
      separators = [...new Set([...defaultSeparators, ...customSeparators])];
      numbersPart = numbers;
    }

    const escapeRegex = (ch) => ch.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
    const regex = new RegExp(`[${separators.map(escapeRegex).join("")}]`);
    const tokens = numbersPart.split(regex);

    Valid.checkSeparator(numbersPart, separators);
    Valid.checkNumber(tokens);

    return tokens.map(Number);
  }
}
