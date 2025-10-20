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
    //3.숫자 추출
    //3.1 input의 값이 없거나 null이라면 0을 반환
    if(input == "" || input.length === 0){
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
    const numberExtraction = numberString.split(defaultDelimitersRegExp);

    //4.덧셈 계산
    const numberList = numberExtraction.map(Number);
    let sum = 0;
    for(let i = 0; i < numberList.length;i++){
      sum += numberList[i];
    }
    return sum;
  }
  
}
export default App;