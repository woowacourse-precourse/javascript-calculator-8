import Parser from '../src/Parser';

describe('Parser', () => {
  let parser;

  beforeEach(() => {
    parser = new Parser();
  });

  describe('parseAndSplit', () => {
    test('빈 문자열 입력 시 빈 배열 반환', () => {
      expect(parser.parseAndSplit('')).toEqual([]);
    });

    test('기본 구분자 - 쉼표', () => {
      expect(parser.parseAndSplit('1,2,3')).toEqual(['1', '2', '3']);
    });

    test('기본 구분자 - 콜론', () => {
      expect(parser.parseAndSplit('1:2:3')).toEqual(['1', '2', '3']);
    });

    test('기본 구분자 - 쉼표와 콜론 혼합', () => {
      expect(parser.parseAndSplit('1,2:3')).toEqual(['1', '2', '3']);
    });

    test('커스텀 구분자', () => {
      expect(parser.parseAndSplit('//;\\n1;2;3')).toEqual(['1', '2', '3']);
    });
  });

  describe('parse', () => {
    test('기본 구분자 반환', () => {
      const result = parser.parse('1,2,3');
      expect(result.letter).toEqual(/[,:]/);
      expect(result.string).toBe('1,2,3');
    });

    test('커스텀 구분자 파싱', () => {
      const result = parser.parse('//;\n1;2;3');
      expect(result.letter).toBe(';');
      expect(result.string).toBe('1;2;3');
    });

    test('\\n을 개행 문자로 변환', () => {
      const result = parser.parse('//;\\n1;2;3');
      expect(result.letter).toBe(';');
      expect(result.string).toBe('1;2;3');
    });
  });
});
