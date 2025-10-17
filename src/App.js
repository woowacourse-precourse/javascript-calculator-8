import { Console } from '@woowacourse/mission-utils';
class App {
  async run() {
    /*입력받기*/
    let INPUT = await Console.readLineAsync("덧셈할 문자열을 입력해주세요.\n");
    
    /* 특수 구분자 판별 및 구분자 ","로 통일 */
    const REGEX = /^\/\/(.*?)\\n/; //구분자 여부 확인 정규형
    if(REGEX.test(INPUT)){
      let SEPERATOR = INPUT.match(REGEX)[1];
      let SAFE = SEPERATOR.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      let sepRegex = new RegExp(SAFE, "g"); //정규형으로 만든후 
      INPUT = INPUT.replace(REGEX,""); //숫자와 구분자만 남기고 삭제
      INPUT = INPUT.replace(sepRegex,",");
    }
    INPUT = INPUT.replace(":",",");
    const NUM = INPUT.split(","); //숫자 추출
    
    /*숫자 더하기*/
    var RESULT = 0;
    /* 값을 더해가며 값이 이상하면 에러 throw
    만약 입력값이 이상하면 위의 정규식 처리가 제대로 되지 않아
    정수가 되지 않거나 숫자가 될 수 없음 */
    for(let element of NUM){
      if(isNaN(Number(element)) || !Number.isInteger(Number(element)) || Number(element) <= 0){          
        throw new Error("[ERROR]");
      }
      RESULT+=Number(element);
    }

    /*출력하기 */
    Console.print(`결과 : ${RESULT}`);
  }
}

export default App;
