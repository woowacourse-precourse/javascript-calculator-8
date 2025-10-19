import NumbersParser from '../../src/models/NumbersParser.js';

describe('NumbersParser', () => {
  let parser;

  beforeEach(() => {
    parser = new NumbersParser();
  });

  test('쉼표로 구분된 숫자들을 파싱한다', () => {
    const numbers = parser.parse('1,2,3', [',', ':']);
    expect(numbers.getSum()).toBe(6);
  });

  test('콜론으로 구분된 숫자들을 파싱한다', () => {
    const numbers = parser.parse('1:2:3', [',', ':']);
    expect(numbers.getSum()).toBe(6);
  });

  test('여러 구분자로 구분된 숫자들을 파싱한다', () => {
    const numbers = parser.parse('1,2:3', [',', ':']);
    expect(numbers.getSum()).toBe(6);
  });

  test('커스텀 구분자로 구분된 숫자들을 파싱한다', () => {
    const numbers = parser.parse('1;2;3', [',', ':', ';']);
    expect(numbers.getSum()).toBe(6);
  });

  test('하나의 숫자만 있을 때 파싱한다', () => {
    const numbers = parser.parse('5', [',', ':']);
    expect(numbers.getSum()).toBe(5);
  });
});
