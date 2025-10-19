class App {
  handleInput() {
    return MissionUtils.Console.readLineAsync(
      "덧셈할 문자열을 입력해 주세요.\n"
    );
  }
  async run() {
    const input = await this.handleInput();

    return input;
  }
}

export default App;
