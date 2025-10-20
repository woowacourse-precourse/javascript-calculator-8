# javascript-calculator-precourse

> 📝 [Notion 정리 문서](https://amplified-pot-cae.notion.site/Week-1-28c75c00010a803e893ec8821706b436?source=copy_link)

## 요구사항

### 과제 진행 요구 사항

- [x] 저장소 포크하고 클론
- [x] README.md에 구현할 기능 목록 정리
- [x] Git 커밋 단위 기능 목록단위로 추가하고, 커밋 메시지 작성

<br>

### 기능 요구 사항

- 쉼표 또는 클론을 구분자로 가지는 문자열을 전달하는 경우 구분자를 기준으로 분리한 각 숫자의 합 반환
- 기본 구분자(쉼표, 콜론) 외의 커스텀 구분자 지정 가능. 커스텀 구분자는 "//"와 "\n" 사이에 위치
  <br>
  `예 : //;\n1;2;3 -> 구분자는 세미콜론(;)이므로 결과값은 6`
- 사용자가 잘못된 값을 입력한 경우 "[ERROR]"로 시작하는 메시지와 함께 `Error`를 발생시킨 후 애플리케이션 종료

## 구현할 기능 목록

- [x] 입출력 구현

  - 문자열 입력 기능
  - 결과 출력 기능
  - 입력 프롬프트

- [x] 숫자 처리

  - 빈 문자열 0으로
  - 숫자 하나만 입력 -> 해당 숫자 사용

- [x] 기본 구분자(쉼표, 콜론) 처리

  - 쉼표로 숫자 분리
  - 클론으로 숫자 분리
  - 쉼표, 콜론 둘 다 사용 시 숫자 분리
  - 분리된 숫자들 합산

- [x] 커스텀 구분자 감지

  - "//"와 "\n" 사이의 커스텀 구분자 추출
  - 커스텀 구분자 존재 여부 사전 확인
  - 커스텀 구분자 표시 구간 제외 후 문자열 추출

- [x] 추출된 문자열에 구분자 적용

  - 커스텀 구분자로 문자열 분리
  - 분리된 숫자들 합산

- [x] 에러 처리

  - 숫자가 아닌 값 입력 시 예외 처리
  - 잘못된 구분자 형식 입력 시 예외 처리

- [x] 테스트

  - 빈 문자열
  - 단순 숫자 입력(구분자x)
  - 기본 구분자(쉼표)
  - 기본 구분자(콜론)
  - 기본 구분자(혼합)
  - 커스텀 구분자
  - 에러 처리

## 플로우차트

<img width="500" alt="image" src="https://gist.github.com/user-attachments/assets/09919705-f5d8-44df-9314-eede4dd8b686" />

## 설계

```
src/
├── App.js              # 입출력, 결과 도출
├── Validator.js        # 유효성 검증
└── Parser.js           # 구분자 파싱
```

메인 로직이 크게 기본 구분자, 커스텀 구분자로 나뉘고, 유효성 검증이 필요하다. 유효성 검증 시에 문자열의 분리가 필요하기 때문에 calculator와 validator의 공통 유틸이 생기게 되고, 이 부분을 해결하기 위해 구분자 체크, 파싱 그리고 구분자로 문자열 분리까지 하는 Parser를 추가로 만들었다.
<br>

### App

메인 실행을 담당, 입출력 받음.

```js
class App {
  async run() {
    try {
      const input = await Console.readLineAsync('프롬프트');

      const parser = new Parser();
      const numbers = parser.parseAndSplit(input);
      //파서 - 문자열 배열로 나누기

      const validator = new Validator();
      const validNumbers = validator.validate(numbers);
      //유효성 검증, validNumbers는 유효성 검증이 끝난 숫자들로 더하기만 하면 됨

      const result = validNumbers.reduce((a, b) => {
        return a + Number(b);
      }, 0);
      //더하기(최종 결과 도출)

      Console.print(result);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}
```

### Parser

```js
class Parser {
  parseAndSplit(input) {
    //빈문자열일 때 빈 배열
    //구분자 확인(parse)
    //구분자로 split(split)
  }
  parse(input) {
    // 커스텀 구분자 체크 및 파싱
    // 반환: { 구분자, 문자열(커스텀 구분자 부분 제외) }
  }
}
```

### Validator

```js
class Validator {
  validate(numbers) {
    //빈 배열이면 그대로 반환
    numbers.forEach((num) => {
      this.checkEmpty(num);
      //비어있는지 확인
      this.checkIsNumber(num);
      //숫자인지 확인
      this.checkNegative(num);
      //음수인지 확인
    });
  }

  checkEmpty(num)

  checkIsNumber(num)

  checkNegative(num)
}
```

<br>
<br>

위의 로직을 다이어그램으로 정리하면 다음과 같다.

![문자열 계산기 흐름도](https://raw.githubusercontent.com/lucykim05/image/main/KakaoTalk_20251019_152553840.png)

<br>

## 소감

처음 fork하고 코드를 봤을 때 객체지향인 것 같다해서 공부했으나, 제대로된 객체지향으로는 하지 못한 것 같습니다. 소규모 작업이기 때문에 덜한 부분도 있긴 하지만요...<br>
설계 -> 구현 -> 디버깅 -> 리팩토링의 과정을 작업하며 동시에 리드미에 정리하는 습관이 있는데, 이번에는 리드미에 너무 많은 정보를 담는 것이 불필요할 것 같아 노션에 정리하였습니다. 작업 후에 리드미를 보니 필요한 부분들만 보여서 더 나은 방법인 것 같다는 생각이 들었습니다.<br>
책임 분리 부분에서 생각하려고 많이 노력하였습니다. 그러다 보니 불필요한 부분들이 많이 생겨서 중간중간 삭제를 많이 했던 것 같습니다.<br>
간단한 미션이라고 생각했는데, 생각할 예외들이 굉장히 많았고, 지금도 아쉬운 점들이 몇몇 보이는 것 같습니다. 제가 생각하지 못한 예외가 있거나, 더 개선할 수 있는 부분이 있다면 이에 대해 리뷰해주시면 너무 감사할 것 같습니다!
