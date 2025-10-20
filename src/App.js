import { error } from "console";
import readline from "readline";

class App {
  async run() {
    // 1. 문자 입력 받기
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    // rl.question("덧셈할 문자열을 입력해주세요\n", (input) => {
    //   console.log(input);

    //   // console.log(stringDefault(input));
    //   // console.log(stringCustom(input));
    //   rl.close();
    // });
    // -> 맨 밑으로 이동

    // 2. 기본 , : 인 경우 문자열 처리
    function stringDefault(input) {
      const letters = input.split(/,|:/);
      return letters.map(validateNumber);
    }

    // 3. 커스텀 문자인 경우 문자열 처리
    function stringCustom(input) {
      const match = input.match(/^\/\/(.)\\n(.*)$/); // \n은 실제 들어갈 때 \\n로 입력됨

      if (!match) throw new Error("[Error] 구분자 형식이 잘못됨(커스텀)");

      const [, delimiter, numbers] = match;

      const letters = numbers.split(new RegExp(`[${delimiter}]`));
      // console.log(letters);
      return letters.map(validateNumber);
    }

    // 4. 처리 받은 배열이 숫자인지 확인 and 음수인지도 확인 -> 에러처리
    function validateNumber(str) {
      const num = Number(str);

      if (isNaN(num) || num < 0) {
        throw new Error("[Error] 숫자가 유효하지 않습니다.");
      }
      return num;
    }

    // 5. 숫자 더하기 진행 (기본인지, 커스텀인지 따라 분기)
    function calSum(input) {
      if (input === "") return 0;
      const isCustom = input.startsWith("//");
      const numbers = isCustom ? stringCustom(input) : stringDefault(input);
      return numbers.reduce((acc, cur) => acc + cur, 0);
    }

    // 6. 최종 실행
    rl.question("덧셈할 문자열을 입력해주세요.\n", (input) => {
      try {
        const result = calSum(input);
        console.log(`결과 : ${result}`);
      } catch (e) {
        console.error(e.message);
      }

      rl.close();
    });
  }
}

export default App;
