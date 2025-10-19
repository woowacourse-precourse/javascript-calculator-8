import { Console } from "@woowacourse/mission-utils";
import Parser from "../feature/parser.js";
import Validation from "../feature/validation.js";

export class Input {
  constructor(parser = new Parser(), validation = new Validation()) {
    this.parser = parser;
    this.validation = validation;
  }

  async readNumbers() {
    const inputValue = await Console.readLineAsync('덧셈할 문자열을 입력해주세요.\n');
    this.validation.validate(inputValue);
    const numbers = this.parser.parse(inputValue);
    return this.parser.parseIntNumbers(numbers);
  }
}
