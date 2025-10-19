import {MissionUtils} from '@woowacourse/mission-utils';

import App from '../src/App.js';
import {calculate} from '../src/calculator.js';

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

describe('문자열 계산기', () => {
  test('커스텀 구분자 사용', async () => {
    const inputs = ['//;\\n1'];
    mockQuestions(inputs);

    const logSpy = getLogSpy();
    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('결과 : 1'));
  });

  test('기본 모드: 쉼표/콜론 합계 (App)', async () => {
    const inputs = ['1,2:3'];
    mockQuestions(inputs);

    const logSpy = getLogSpy();
    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('결과 : 6'));
  });

  test('기본 모드: 커스텀 구분자 (App)', async () => {
    const inputs = ['//;\\n1;2;3'];
    mockQuestions(inputs);

    const logSpy = getLogSpy();
    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('결과 : 6'));
  });

  test('기본 모드: 음수 입력은 에러 (App)', async () => {
    const inputs = ['-1,2,3'];
    mockQuestions(inputs);

    const logSpy = getLogSpy();
    const app = new App();

    await app.run();
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('[ERROR]'));
  });


  test('기본 모드: 빈 문자열 → 0 (Calculator)', () => {
    expect(calculate('')).toBe(0);
  });

  test('기본 모드: 쉼표/콜론 합계 (Calculator)', () => {
    expect(calculate('1,2')).toBe(3);
    expect(calculate('1,2,3')).toBe(6);
    expect(calculate('1,2:6')).toBe(9);
  });

  test('기본 모드: 커스텀 구분자 (Calculator)', () => {
    expect(calculate('//|\\n3|10|1')).toBe(14);
  });

  test('기본 모드: 연속 구분자 에러 (Calculator)', () => {
    expect(() => calculate('1,,2')).toThrow('[ERROR]');
    expect(() => calculate('//;\\n1;;2')).toThrow('[ERROR]');
  });

  test('기본 모드: 선행/후행 구분자 에러 (Calculator)', () => {
    expect(() => calculate(',1,2')).toThrow('[ERROR]');
    expect(() => calculate('1,2,')).toThrow('[ERROR]');
  });

  test('기본 모드: 잘못된 숫자 형식 에러 (Calculator)', () => {
    expect(() => calculate('1e3')).toThrow('[ERROR]');
    expect(() => calculate('1..2')).toThrow('[ERROR]');
    expect(() => calculate('.2')).toThrow('[ERROR]');
    expect(() => calculate('1.')).toThrow('[ERROR]');
  });

  test('확장 모드: 우선순위/좌결합 (Calculator)', () => {
    const input = '//+\\n//-\\n//*\\n///\\n1+2*3-4/2';
    expect(calculate(input)).toBe(1 + 2 * 3 - 4 / 2);
  });

  test('확장 모드: 덧셈만 (Calculator)', () => {
    const input = '//+\\n//-\\n//*\\n///\\n10+20+30';
    expect(calculate(input)).toBe(60);
  });

  test('확장 모드: 곱셈/나눗셈 (Calculator)', () => {
    const input = '//+\\n//-\\n//*\\n///\\n8*2/4';
    expect(calculate(input)).toBe(8 * 2 / 4);
  });

  test('확장 모드: 연속 구분자 1--2 (Calculator)', () => {
    const input = '//+\\n//-\\n//*\\n///\\n1--2';
    expect(() => calculate(input))
        .toThrow('[ERROR] 구분자가 연속으로 존재합니다.');
  });

  test('확장 모드: 선행 구분자 +2 (Calculator)', () => {
    const input = '//+\\n//-\\n//*\\n///\\n+2';
    expect(() => calculate(input))
        .toThrow('[ERROR] 합산 문법 오류: 첫 항목은 숫자여야 합니다. pos 0');
  });

  test('확장 모드: 후행 구분자 1+ (Calculator)', () => {
    const input = '//+\\n//-\\n//*\\n///\\n1+';
    expect(() => calculate(input))
        .toThrow('[ERROR] 선행/후행 구분자는 허용되지 않습니다.');
  });

  test('확장 모드: 0으로 나누기 (Calculator)', () => {
    const input = '//+\\n//-\\n//*\\n///\\n1/0';
    expect(() => calculate(input)).toThrow('[ERROR] 0으로 나눌 수 없습니다.');
  });

  test('확장 모드: 미정의 구분자 사용 (Calculator)', () => {
    const input = '//+\\n//-\\n//*\\n///\\n1@2';
    expect(() => calculate(input))
        .toThrow('[ERROR] 허용되지 않은 문자 "@" (pos 1)');
  });
});
