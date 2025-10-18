class Parser {
  parseAndSplit(input) {
    if (input === '') {
      return [];
    }

    const { letter, string } = this.parseAndSplit(input);

    return this.parseAndSplit(string, letter);
  }

  parse(input) {
    if (input.startsWith('//')) {
      const endIndex = input.indexOf('\n');
      const letter = input.substring(2, endIndex);
      const string = input.substring(endIndex + 1);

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
