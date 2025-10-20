class App {
  async run() {
    // 예외 처리
    try {
      const { Console } = await import("@woowacourse/mission-utils");
      Console.print("덧셈할 문자열을 입력해 주세요.");

      const input = await Console.readLineAsync();

      const result = add(input);

      Console.print(`결과 : ${result}`);
    } catch (error) {
      const { Console } = await import("@woowacourse/mission-utils");
      const message =
        error?.message ?? "[ERROR] 알 수 없는 오류가 발생했습니다.";
      Console.print(message);
    }
  }
}

export default App;
