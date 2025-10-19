import DelimiterPrefixRemover from '../../src/models/DelimiterPrefixRemover.js';

describe('DelimiterPrefixRemover', () => {
  let remover;

  beforeEach(() => {
    remover = new DelimiterPrefixRemover();
  });

  test('커스텀 구분자 선언부를 제거한다', () => {
    expect(remover.removePrefix('//;\\n1;2;3')).toBe('1;2;3');
  });

  test('커스텀 구분자가 없으면 원본 문자열을 반환한다', () => {
    expect(remover.removePrefix('1,2,3')).toBe('1,2,3');
  });
});
