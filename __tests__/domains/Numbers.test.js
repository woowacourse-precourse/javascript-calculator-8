import Numbers from '../../src/domains/Numbers.js';

describe('Numbers', () => {
  test('숫자들의 합을 정확히 계산한다', () => {
    const numbers = new Numbers([1, 2, 3]);
    expect(numbers.getSum()).toBe(6);
  });

  test('0이 있으면 예외를 발생시킨다', () => {
    expect(() => new Numbers([0, 1, 2])).toThrow('[ERROR]');
  });

  test('음수가 있으면 예외를 발생시킨다', () => {
    expect(() => new Numbers([-1, 2, 3])).toThrow('[ERROR]');
    expect(() => new Numbers([1, -2, 3])).toThrow('[ERROR]');
  });
});
