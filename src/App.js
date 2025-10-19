class App {
  add(stringNumbers) {
    if (!stringNumbers) {
      return 0;
    }

    let delimiter = /,|:|\n/;
    let numbersPart = stringNumbers;

    if (stringNumbers.startsWith("//")) {
      const newLineIndex = stringNumbers.indexOf("\n");
      const customDelimiter = stringNumbers.substring(2, newLineIndex);
      const escapedDelimiter = customDelimiter.replace(
        /[-\/\\^$*+?.()|[\]{}]/g,
        "\\$&"
      );
      delimiter = new RegExp(escapedDelimiter);
      numbersPart = stringNumbers.substring(newLineIndex + 1);
    }

    const numbers = numbersPart.split(delimiter).map(Number);

    return numbers.reduce((sum, current) => sum + current, 0);
  }

  async run() {
    console.log("\n--- 3단계 실행 결과 ---");
    console.log('입력: "//;\\n1;2;3"', "결과:", this.add("//;\n1;2;3")); // 6
  }
}

// const app = new App();
// app.run();

export default App;
