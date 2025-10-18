import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // Console.readLine 출력 양식
    // 문제 출력 양식 : 덧셈할 문자열을 입력해 주세요.
    Console.readLine("덧셈할 문자열을 입력해 주세요.",(input)=>{
      console.log(input);
    })

    // delimiter : 구분자를 담는 배열
    // 기본 구분자 : , 와 :
    // 커스텀 구분자 : 파싱 후 구분자 배열에 추가
    const delimiters = [",",":"];

  }
}

export default App;
