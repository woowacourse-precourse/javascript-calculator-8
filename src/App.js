class App {
  add(stringNumbers) {
    if (!stringNumbers) {
      return 0;
    }

    const numbers = stringNumbers.split(",").map(Number);

    return numbers.reduce((sum, current) => sum + current, 0);
  }

  async run() {
    console.log("--- 1단계 실행 결과 ---");
    console.log('입력: ""', "결과:", this.add(""));
    console.log('입력: "1"', "결과:", this.add("1"));
    console.log('입력: "1,2"', "결과:", this.add("1,2"));
  }
}

// const app = new App();
// app.run();

export default App;
