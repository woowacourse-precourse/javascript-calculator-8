import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
    const result = App.add(input);
    Console.print(`결과 : ${result}`);
  }
  
  static add(input) {
    // null과 빈 문자열 처리
    if (input === null || input === undefined || input === "") {
      Console.print("[ERROR] 입력이 잘못되었습니다.")
      return 0;
    }

    // 기본 구분자 설ㅈ어
    let delimiter = /,|:/;
    let numbers = input;

    // 커스텀 구분자 설정
    if (typeof input === "string" && input.startsWith("//")) {
      const m = input.match(/^\/\/(.+?)(?:\r\n|\n|\\n)([\s\S]*)$/);
      if (m) {
        const custom = m[1];
        numbers = m[2];
        delimiter = new RegExp(App.regexEscape(custom));
      }
    }

    return App.stringSum(numbers.split(delimiter));
  }

  // 문자열 배열 합산
  static stringSum(strs) {
    let sum = 0;
    
    for (const str of strs) {
      const number = App.parseNumber(str);            
      sum += number;
    }
    
    return sum;
  }

  // 문자열을 정수로 변환
  static parseNumber(str) {
    if (!/^-?\d+$/.test(str)) {
      throw new Error("[ERROR]");
    }
    return Number.parseInt(str, 10);
  }

  // 정규식 특수문자 이스케이프
  static regexEscape(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}

export default App;
