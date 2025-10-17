import { MissionUtils } from '@woowacourse/mission-utils';

class Input {
  async read() {
    const input = await MissionUtils.Console.readLineAsync('덧셈할 문자열을 입력해 주세요.\n');

    // 빈 문자열 또는 공백인 경우
    if (input.trim() === '') {
      return [0];
    }

    const match = input.match(/(^\/\/(.+?)(?:\\n|\n))/);

    // 커스텀 구분자 형식 확인
    if (input.startsWith('//') && !match) {
      throw new Error('[ERROR] 잘못된 형식의 구분자 입니다.');
    }

    // 커스텀 구분자
    const customDelimiter = match?.[2];

    // 커스텀 구분자가 숫자 문자열인 경우
    if (customDelimiter && /^\d+$/.test(customDelimiter)) {
      throw new Error('[ERROR] 잘못된 구분자 입니다.');
    }

    // 커스텀 구분자 부분 제거한 문자열
    let str = customDelimiter ? input.replace(match[0], '') : input;
    str = str.replace(/^(?:[\s]|n)+/, '');

    // 구분자 저장
    const delimiters = [':', ','];

    if (customDelimiter) {
      delimiters.push(customDelimiter);
    }

    // 구분자 찾기
    const delimiter = delimiters.find((d) => str.includes(d));

    // 구분자 기준으로 문자열 나누고 숫자로 변환
    const numbers = delimiter ? str.split(delimiter).map(Number) : [str].map(Number);

    // 커스텀 구분자만 존재하거나 빈 문자열만 있는 경우
    if (customDelimiter && str.split(customDelimiter).every((s) => s.trim() === '')) {
      return [0];
    }

    // 숫자가 아닌 것이 있는지 확인
    const hasInvalidNumber = numbers.some((num) => isNaN(num));

    // 숫자가 아닌 것이 있는 경우
    if (hasInvalidNumber) {
      throw new Error('[ERROR] 잘못된 입력값 입니다.');
    }

    const isNegativeNumber = numbers.some((num) => num < 0);

    // 음수 검증
    if (isNegativeNumber) {
      throw new Error('[ERROR] 잘못된 입력값 입니다.');
    }

    return numbers;
  }
}

export default Input;
