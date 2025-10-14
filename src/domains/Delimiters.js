class Delimiters {
  #delimiters;

  constructor(customDelimiter) {
    this.#delimiters = [',', ':'];
    if (customDelimiter) {
      this.#delimiters.push(customDelimiter);
    }
  }

  getDelimiters() {
    return this.#delimiters;
  }
}

export default Delimiters;
