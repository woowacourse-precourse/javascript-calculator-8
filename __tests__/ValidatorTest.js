import Validator from '../src/Validator';

describe('Validator', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  describe('validate', () => {
    test('빈 배열은 그대로 반환', () => {
      expect(validator.validate([])).toEqual([]);
    });

    test('정상적인 숫자 배열 통과', () => {
      expect(validator.validate(['1', '2', '3'])).toEqual(['1', '2', '3']);
    });

    test('0 포함 배열 통과', () => {
      expect(validator.validate(['0', '1', '2'])).toEqual(['0', '1', '2']);
    });

    test('빈 문자열 포함 시 에러', () => {
      expect(() => validator.validate(['1', '', '3'])).toThrow(
        '[ERROR] 연속된 구분자 사용'
      );
    });

    test('숫자가 아닌 문자열 포함 시 에러', () => {
      expect(() => validator.validate(['1', 'a', '3'])).toThrow(
        '[ERROR] 잘못된 입력 형식'
      );
    });

    test('음수 포함 시 에러', () => {
      expect(() => validator.validate(['-1', '2', '3'])).toThrow(
        '[ERROR] 음수 입력'
      );
    });
  });

  describe('checkEmpty', () => {
    test('빈 문자열이면 에러', () => {
      expect(() => validator.checkEmpty('')).toThrow(
        '[ERROR] 연속된 구분자 사용'
      );
    });
  });

  describe('checkIsNumber', () => {
    test('숫자 문자열은 통과', () => {
      expect(() => validator.checkIsNumber('123')).not.toThrow();
    });

    test('문자가 포함되면 에러', () => {
      expect(() => validator.checkIsNumber('12a')).toThrow(
        '[ERROR] 잘못된 입력 형식'
      );
    });

    test('특수문자는 에러', () => {
      expect(() => validator.checkIsNumber('@#$')).toThrow(
        '[ERROR] 잘못된 입력 형식'
      );
    });
  });

  describe('checkNegative', () => {
    test('양수는 통과', () => {
      expect(() => validator.checkNegative('5')).not.toThrow();
    });

    test('0은 통과', () => {
      expect(() => validator.checkNegative('0')).not.toThrow();
    });

    test('음수는 에러', () => {
      expect(() => validator.checkNegative('-1')).toThrow('[ERROR] 음수 입력');
    });
  });
});
