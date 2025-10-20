
import { Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    try{
    //1.값 입력
    Console.print("덧셈할 문자열을 작성하세요.");
    const input = await Console.readLineAsync("");
    const result = this.calculate(input);
    Console.print(`결과 : ${result}`);
    }catch(error){
      //예외 발생시 에러 메시지 출력
      Console.print(error.message);
      // 에러 메시지 출력 후, 에러를 알리기 위해 에러를 다시 던짐
      throw error;
    }
  }
  calculate(input){
    //3.숫자 추출
    input = input.trim();
    //3.1 input의 값이 없거나 null이라면 0을 반환
    if(!input || input.trim().length === 0){
      return 0;
    }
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

    //3.2 defaultDelimiters의 구분자에 따라 split을 사용하여 값을 쪼갠다.
    const delimitersRegExp = new RegExp(`[${defaultDelimiters.join('')}]`);
    const numberExtraction = numberString.split(delimitersRegExp);

    //4.덧셈 계산
    const numberList = numberExtraction.map(Number);
    let sum = 0;

    //5.예외처리
    for(let i = 0;i < numberList.length;i++){
      //numberList에 숫자가 아닌 다른 값이 들어왔을 때
      if(isNaN(numberList[i])){
        throw new Error("[ERROR] 숫자로 변환할 수 없는 문자가 포함되어 있습니다.");
      }
      //numberList에 음수의 숫자 값이 들어왔을 때
      if(numberList[i] < 0){
        throw new Error("[ERROR] 음수로 입력할 수 없습니다.");
      }
    }
    
    //4.1 리스트에 있는 값들을 더함
    for(let i = 0; i < numberList.length;i++){
      sum += numberList[i];
    }
    return sum;
  }
  
}
export default App;