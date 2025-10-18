import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // Console.readLine 출력 양식
    // 문제 출력 양식 : 덧셈할 문자열을 입력해 주세요.
    Console.readLine("덧셈할 문자열을 입력해 주세요.",(answer)=>{
      console.log(answer);
    })
    console.log(answer);
  }
}

export default App;
