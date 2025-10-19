class Parser {
  parseAndSplit(input) {
    if (input === '') {
      return [];
    }

    const { letter, string } = this.parse(input);
    return this.split(string, letter);
  }

  parse(input) {
    if (input.startsWith('//')) {
      const replacedInput = input.replace(/\\n/g, '\n');
      const endIndex = replacedInput.indexOf('\n');
      const letter = replacedInput.substring(2, endIndex).trim();
      const string = replacedInput.substring(endIndex + 1).trim();

      //커스텀 구분자
      return { letter, string };
    }
    //기본 구분자
    return { letter: /[,:]/, string: input };
  }

  split(string, letter) {
    return string.split(letter);
  }
}

export default Parser;
