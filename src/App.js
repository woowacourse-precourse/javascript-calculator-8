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

    const numberStrings = numbersPart.split(delimiter);
    let sum = 0;

    for (const s of numberStrings) {
      const num = parseInt(s, 10);

      if (isNaN(num)) throw new Error(`[ERROR] 잘못된 값이 입력되었습니다.`);
      if (num < 0) throw new Error(`[ERROR] 음수는 허용되지 않습니다.`);

      if (num > 1000) continue;

      sum += num;
    }
    return sum;
  }

  async run() {
    console.log("\n--- 5단계 실행 결과 ---");
    console.log('입력: "1001,2"', "결과:", this.add("1001,2")); // 2
  }
}

// const app = new App();
// app.run();

export default App;
