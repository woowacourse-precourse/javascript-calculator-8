import Delimiters from '../../src/domains/Delimiters.js';

describe('Delimiters', () => {
  test('커스텀 구분자가 없으면 기본 구분자만 반환한다', () => {
    const delimiters = new Delimiters();
    expect(delimiters.getDelimiters()).toEqual([',', ':']);
  });

  test('커스텀 구분자가 있으면 기본 구분자와 함께 반환한다', () => {
    const delimiters = new Delimiters(';');
    expect(delimiters.getDelimiters()).toEqual([',', ':', ';']);
  });
});
