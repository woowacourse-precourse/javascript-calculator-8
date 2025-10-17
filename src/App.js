import { Console } from '@woowacourse/mission-utils';
class App {
  async run() {
    //입력받기
    let INPUT = await Console.readLineAsync("덧셈할 문자열을 입력해주세요.\n");
    //특수구분자 판별
    const REGEX = /^\/\/(.*?)\\n/; //구분자 여부 확인
    let SEPERATOR=[",",":"]; //기본 구분자 설정
    if(REGEX.test(INPUT)){ //있으면 구분자 추가
      SEPERATOR.push(INPUT.match(REGEX)[1]);
    }
    INPUT = INPUT.replace(REGEX,""); //숫자와 구분자만 남기고 삭제
  }
}

export default App;
