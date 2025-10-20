import { MissionUtils } from "@woowacourse/mission-utils";

// 상수 정의부입니다.
const ERROR_PREFIX = "[ERROR]";
const DEFAULT_DELIMITERS = [",", ":"];

// 입력값을 분석하는 함수입니다.
function parseInput(input) {
  // 커스텀 구분자 형식인지 확인합니다. (예: "//;\n1;2;3")
  if (input.startsWith('//')) {
    const newlineIndex = input.indexOf('\\n');
    // "//" 다음에는 반드시 "\n" (줄바꿈) 문자가 와야 합니다.
    if (newlineIndex === -1) {
      throw new Error(`${ERROR_PREFIX} 커스텀 구분자 형식이 올바르지 않습니다. (//와 \n 사이에 구분자가 있어야 합니다)`);
    }

    // "//"와 "\n" 사이의 문자열을 커스텀 구분자로 추출합니다.
    const customDelimiter = input.substring(2, newlineIndex);

    // 커스텀 구분자는 반드시 한 글자로 설정합니다.
    if (customDelimiter.length !== 1) {
      throw new Error(`${ERROR_PREFIX} 커스텀 구분자는 한 글자여야 합니다.`);
    }

    // 실제 숫자 부분은 "\n" 다음부터 시작됩니다.
    const numberString = input.substring(newlineIndex + 2);

    // 분석 결과를 반환합니다. 커스텀 구분자와 기본 구분자를 모두 사용하도록 합쳐줍니다.
    return {
      delimiters: [customDelimiter, ...DEFAULT_DELIMITERS],
      numberString: numberString,
    };
  }

  // 커스텀 구분자 형식이 아니라면, 기본 구분자와 입력 문자열 전체를 반환합니다.
  return {
    delimiters: DEFAULT_DELIMITERS,
    numberString: input,
  };
}

// 합 계산을 수행하는 함수입니다.
function calculateSum(input) {
  if(input === "") {
    return 0;
  }

  const { delimiters, numberString } = parseInput(input);

  // 정규 표현식을 사용하여 여러 구분자로 문자열을 분리합니다. 또한, '.'과 같은 특수문자를 이스케이프 처리합니다.
  const escapedDelimiters = delimiters.map(delimiter => delimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const splitRegex = new RegExp(escapedDelimiters.join("|"));
  const numberTokens = numberString.split(splitRegex);

  // 만들어진 정규식으로 숫자 문자열을 분리하여 배열을 만듭니다.
  const numbersAsStrings = numberString.split(splitRegex);

  let sum = 0;
  for (const str of numbersAsStrings) {
    // "1,,2" 처럼 구분자가 연속으로 나올 경우 생기는 비어있는 항목은 건너뜁니다.
    if (str.trim() === '') continue;

        if (str.trim() === '') continue;

    const num = Number(str);

    // 숫자로 변환할 수 없거나, 음수이면 에러를 발생시킵니다.
    if (isNaN(num)) {
      throw new Error(`${ERROR_PREFIX} 입력값에 숫자가 아닌 문자가 포함되어 있습니다.`);
    }
    if (num < 0) {
      throw new Error(`${ERROR_PREFIX} 음수는 입력할 수 없습니다.`);
    }
    
    sum += num;
  }

  return sum;
}


class App {
  async run() {
    try {
      const userInput = await MissionUtils.Console.readLineAsync(
        "덧셈할 문자열을 입력해 주세요.\n",
      );

      const result = calculateSum(userInput);
      
      // 최종 결과를 화면에 출력합니다.
      MissionUtils.Console.print(`결과 : ${result}`);

    } catch (error) {
      MissionUtils.Console.print(error.message);
      throw error;
    }
  }
}

export default App;
