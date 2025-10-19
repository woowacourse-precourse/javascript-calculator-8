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

      if (isNaN(num)) {
        throw new Error(
          `[ERROR] 잘못된 값이 입력되었습니다. '${s}'는 숫자가 아닙니다.`
        );
      }

      if (num < 0) {
        throw new Error(`[ERROR] 음수는 허용되지 않습니다: ${num}`);
      }

      sum += num;
    }
    return sum;
  }

  async run() {
    console.log("\n--- 4단계 실행 결과 ---");
    try {
      this.add("1,-2,3");
    } catch (e) {
      console.error("음수 테스트:", e.message);
    }
    try {
      this.add("1,a,3");
    } catch (e) {
      console.error("숫자 아닌 값 테스트:", e.message);
    }
  }
}

// const app = new App();
// app.run();

export default App;
