class App {
  async run() {
    const { Console } = await import("@woowacourse/mission-utils");
    Console.print("덧셈할 문자열을 입력해 주세요.");

    const input = await Console.readLineAsync();
  }
}

export default App;
