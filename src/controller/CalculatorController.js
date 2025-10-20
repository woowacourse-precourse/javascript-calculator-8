class CalculatorController {
  constructor(inputView, outputView, calculatorService) {
    this.inputView = inputView;
    this.outputView = outputView;
    this.calculatorService = calculatorService;
  }

  /**
   * 애플리케이션의 메인 실행 흐름을 담당한다.
   *
   * 동작 과정:
   * 1. InputView를 통해 사용자로부터 문자열 입력을 비동기로 받는다.
   * 2. CalculatorService를 통해 입력값을 계산한다.
   * 3. 계산 결과를 OutputView.printResult로 출력한다.
   * 4. 계산 중 오류가 발생하면 OutputView.printErrorMessage로 에러 메시지를 출력하고,
   *    Promise를 reject하여 상위(App.run)로 에러를 전파한다.
   *
   * @async
   * @returns {Promise<void>} 계산이 성공하면 resolve, 오류 발생 시 reject
   * @throws {Error} CalculatorService 내부에서 발생한 에러를 그대로 전파함
   */
  async start() {
    const input = await this.inputView.readInput(
      '덧셈할 문자열을 입력해 주세요.\n'
    );

    try {
      const result = this.calculatorService.calculate(input);
      this.outputView.printResult(result);
    } catch (error) {
      this.outputView.printError(error.message);
      throw error;
    }
  }
}

export default CalculatorController;
