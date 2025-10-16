import { Console } from '@woowacourse/mission-utils';
class App {
  async run() {
    //입력받기
    const INPUT = await Console.readLineAsync("덧셈할 문자열을 입력해주세요.\n");
  }
}

export default App;
