import {
  validatePositive,
  validateNumericValue,
  validateInputFormat,
} from '../../src/utils/validators.js';

describe('validators', () => {
  describe('validatePositive', () => {
    test('양수는 유효하다', () => {
      expect(() => validatePositive(1)).not.toThrow();
    });

    test('음수는 유효하지 않다', () => {
      expect(() => validatePositive(-1)).toThrow('[ERROR]');
    });

    test('0은 유효하지 않다', () => {
      expect(() => validatePositive(0)).toThrow('[ERROR]');
    });
  });

  describe('validateNumericValue', () => {
    test('숫자 문자열은 유효하다', () => {
      expect(() => validateNumericValue('1')).not.toThrow();
    });

    test('숫자가 아닌 문자열은 유효하지 않다', () => {
      expect(() => validateNumericValue('a')).toThrow('[ERROR]');
      expect(() => validateNumericValue('abc')).toThrow('[ERROR]');
    });
  });

  describe('validateInputFormat', () => {
    test('빈 문자열은 유효하다', () => {
      expect(() => validateInputFormat('')).not.toThrow();
    });

    test('기본 구분자로 구분된 양수는 유효하다', () => {
      expect(() => validateInputFormat('1,2,3')).not.toThrow();
      expect(() => validateInputFormat('1:2:3')).not.toThrow();
      expect(() => validateInputFormat('1,2:3')).not.toThrow();
    });

    test('커스텀 구분자를 사용한 형식은 유효하다', () => {
      expect(() => validateInputFormat('//;\\n1;2;3')).not.toThrow();
    });

    test('커스텀 구분자만 있으면 유효하지 않다', () => {
      expect(() => validateInputFormat('//;\n')).toThrow('[ERROR]');
    });

    test('0으로 시작하는 숫자는 유효하지 않다', () => {
      expect(() => validateInputFormat('01,2,3')).toThrow('[ERROR]');
    });

    test('잘못된 커스텀 구분자 형식은 유효하지 않다', () => {
      expect(() => validateInputFormat('/;\\n1;2;3')).toThrow('[ERROR]');
      expect(() => validateInputFormat('//;1;2;3')).toThrow('[ERROR]');
    });

    test('구분자가 연속으로 나오면 유효하지 않다', () => {
      expect(() => validateInputFormat('1,,2')).toThrow('[ERROR]');
      expect(() => validateInputFormat('1::2')).toThrow('[ERROR]');
    });

    test('문자가 포함되면 유효하지 않다', () => {
      expect(() => validateInputFormat('1,a,3')).toThrow('[ERROR]');
    });
  });
});
