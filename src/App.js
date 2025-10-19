import { Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    //1.값 입력
    Console.print("덧셈할 문자열을 작성하세요.");
    const input = await Console.readLineAsync("");
    const result = this.calculate(input);
    Console.print(`결과 : ${result}`);
  }
  calculate(input){
    //2.구분자 설정
    let numberString = input;
    let defaultDelimiters = [',',':'];
    const customDelimiters = input.match(/\/\/(.)\\n(.*)/);
    
    //customDelimiters에 match의 형식이 일치할 때(형식이 일치하지 않으면 null 값을 반환하여 진행하지 않음)
    if(customDelimiters){
      const customChar = customDelimiters[1];
      numberString = customDelimiters[2];
      defaultDelimiters.push(customChar);
    }
    return 0;
  }
}
export default App;