# MEMO

> [!NOTE]
>
> ## 문제 풀이 중 생각나는 아이디어를 적은 노트입니다.
>
> - 문제 풀이 방식이 여러가지가 나올 수 있을거 같아서 작성되었습니다.

## 구분자를 어떻게 추출하는가 방식 차이

- 정규식을 이용하여 입력 받은 문자열 중에서 구분자 추출 `//`와 `\n`사이라는 것을 이용한 정규식 추출
  - `\/\/(.+)\n`
    - `\/\/` : 문자열이 `//`로 시작
    - `(.+)` : 문자 1개 이상
    - `\n` : `\n`로 종료
    - `//`로 시작해서 `\n`로 끝나는 사이에 문자를 추출한다.
- startsWith와 endsWith를 이용한 추출(자바스크립트 String 메서드를 활용한 방식)
  - startsWith("//")로 시작 지점을 확인 후 substring으로 추출
  - endsWith("\n")로 예외처리(`\n`로 끝나지 않으면 오류)

## 입력 받은 문자열을 어떻게 나누는가 방식 차이 : split()

- 정규식을 이용한 방법
- 입력 받은 문자열에 구분자 배열의 구분자가 있다면 하나로 통일 시킨 후 split

## 참고 자료

- [정규표현식 - MDN](https://developer.mozilla.org/ko/docs/Web/JavaScript/Guide/Regular_expressions)

- [reduce method - MDN](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
