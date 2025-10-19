import DelimitersParser from '../../src/models/DelimitersParser.js';

describe('DelimitersParser', () => {
  let parser;

  beforeEach(() => {
    parser = new DelimitersParser();
  });

  test('커스텀 구분자가 없으면 기본 구분자만 포함된 Delimiters를 반환한다', () => {
    const delimiters = parser.parse('1,2,3');
    expect(delimiters.getDelimiters()).toEqual([',', ':']);
  });

  test('커스텀 구분자가 있으면 해당 구분자를 포함한 Delimiters를 반환한다', () => {
    const delimiters = parser.parse('//;\\n1;2;3');
    expect(delimiters.getDelimiters()).toContain(';');
  });
});
