import App from '../src/App.js';
import { MissionUtils } from '@woowacourse/mission-utils';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('예제 테스트', () => {
  describe('성공 케이스', () => {
    test.each([
      { input: '//;\\n1', answer: 1 },
      { input: '//a\\n1aaa3', answer: 4 },
      { input: '////\\n1//2', answer: 3 },
    ])('입력: $input → 결과: $answer', async ({ input, answer }) => {
      mockQuestions([input]);

      const logSpy = getLogSpy();
      const app = new App();
      await app.run();

      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining(`결과 : ${answer}`)
      );
    });
  });
  describe('실패 케이스', () => {
    test.each([
      { input: '1,2,3//;\\n', message: '올바르지 않은 형식입니다.' },
      { input: '-1,2,3', message: '문자열은 양수만 입력 가능합니다.' },
      { input: '//\\n1,1', message: '커스텀 구분자는 비어있을 수 없습니다.' },
      {
        input: '//\\n\\n\\n1',
        message: '커스텀 구분자는 비어있을 수 없습니다.',
      },
      {
        input: '//1\\n11,2,3',
        message: '커스텀 구분자에 숫자가 포함될 수 없습니다.',
      },
    ])('입력: $input → 에러: $message', async ({ input, message }) => {
      mockQuestions([input]);

      const app = new App();

      await expect(app.run()).rejects.toThrow(`[ERROR] ${message}`);
    });
  });
});
