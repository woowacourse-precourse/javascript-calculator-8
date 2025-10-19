import { MissionUtils } from '@woowacourse/mission-utils';
import Input from '../src/Input.js';

describe('Input Class', () => {
  let inputInstance;

  beforeEach(() => {
    inputInstance = new Input();
  });

  const mockQuestions = (inputs) => {
    MissionUtils.Console.readLineAsync = jest.fn();
    MissionUtils.Console.readLineAsync.mockImplementation(() => {
      const input = inputs.shift();
      return Promise.resolve(input);
    });
  };

  describe('Input 클래스 테스트', () => {
    const runRead = async (inputs) => {
      mockQuestions(inputs);
      return inputInstance.read();
    };

    const expectToThrowError = async (inputs) => {
      await expect(runRead(inputs)).rejects.toThrow('[ERROR]');
    };

    describe('✅ 정상 입력 테스트', () => {
      test.each([
        ['구분자 "," 사용', ['1,2,3'], [1, 2, 3]],
        ['구분자 ":" 사용', ['1:2:3'], [1, 2, 3]],
        ['커스텀 구분자 "//;\n1;2;3"', ['//;\n1;2;3'], [1, 2, 3]],
        ['커스텀 구분자 "//;\\n1"', ['//;\\n1'], [1]],
        ['커스텀 구분자 "//-\\n4-5-6"', ['//-\\n4-5-6'], [4, 5, 6]],
        ['커스텀 구분자 "//++\\n4++5++6"', ['//++\\n4++5++6'], [4, 5, 6]],
        ['커스텀 구분자 "//++\n4++5++6"', ['//++\n4++5++6'], [4, 5, 6]],
        ['빈 문자열 입력 시 0 반환', ['   '], [0]],
        ['커스텀 구분자 정의 후 값 없음', ['//;\n'], [0]],
        ['커스텀 구분자만 존재', ['//;\n;'], [0]],
        ['구분자 중복', ['1,,2,3'], [1, 0, 2, 3]],
        ['정규식 특수문자 구분자 "*" 사용', ['//*\n1*2*3'], [1, 2, 3]],
        ['공백 구분자', ['// \n1 2 3'], [1, 2, 3]],
        ['숫자 사이 공백', ['1, 2, 3'], [1, 2, 3]],
        ['0 포함', ['0,1,2'], [0, 1, 2]],
        ['긴 구분자', ['//----\n1----2----3'], [1, 2, 3]],
      ])('%s', async (_, inputs, expected) => {
        const numbers = await runRead(inputs);
        expect(numbers).toEqual(expected);
      });
    });

    describe('⚠️ 에러 발생 테스트', () => {
      test.each([
        ['커스텀 구분자 줄바꿈 누락', ['//;1;2;3']],
        ['숫자 포함 구분자', ['//1\n11213']],
        ['잘못된 커스텀 구분자 형식', ['//;\\1;2;3']],
        ['숫자가 아닌 값 포함', ['1,a,3']],
        ['음수 포함', ['1,-2,3']],
      ])('%s', async (_, inputs) => {
        await expectToThrowError(inputs);
      });
    });
  });
});
