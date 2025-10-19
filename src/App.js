class App {
  add(stringNumbers) {
    if (!stringNumbers) {
      return 0;
    }

    const numbers = stringNumbers.split(/[,:\n]/).map(Number);

    return numbers.reduce((sum, current) => sum + current, 0);
  }

  async run() {
    console.log("\n--- 2단계 실행 결과 ---");
    console.log('입력: "1,2:3\\n4"', "결과:", this.add("1,2:3\n4")); // 10
  }
}

// const app = new App();
// app.run();

export default App;
