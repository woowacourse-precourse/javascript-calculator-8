class App {
  splitString(input, separators) {
    const REGEXP_SEPARATOR = new RegExp(`[${separators}]`)
    const SPLITED_RESULT = input.split(REGEXP_SEPARATOR);
    return SPLITED_RESULT;
  }
}

export default App;
