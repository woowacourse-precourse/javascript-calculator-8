# JavaScript Calculator

확장 가능한 환경 설정을 갖춘 Node.js 기반 문자열 계산기 애플리케이션입니다.

## 시작하기

### 필수 요구사항
- Node.js >= 22.19.0
- npm >= 10.8.2

### 설치
```bash
npm install
```

### 실행
```bash

# 기본 실행
npm start

# 개발 환경 (디버그 모드)
node scripts/dev.js

# 프로덕션 환경
node scripts/prod.js

# 테스트 환경
node scripts/test-env.js
```

## 환경 설정

### 환경 변수
`env.example` 파일을 참고하여 환경 변수를 설정할 수 있습니다:

```bash
# 환경 파일 복사
cp env.example .env
```

### 주요 설정
- `NODE_ENV`: 실행 환경 (development/production/test)
- `LOG_LEVEL`: 로그 레벨 (info/debug/warn/error)
- `MAX_NUMBER`: 계산기 최대 숫자 제한
- `ALLOW_NEGATIVE`: 음수 허용 여부
- `DEBUG`: 디버그 모드 활성화

## 테스트

```bash
npm test
```

## 프로젝트 구조

```
src/
├── config/
│   └── env.js          # 환경 설정 관리
├── App.js              # 메인 애플리케이션
├── Calculator.js       # 계산기 로직
├── Parser.js           # 입력 파싱
├── Validator.js        # 입력 검증
└── index.js           # 진입점

scripts/
├── dev.js             # 개발 환경 실행
├── prod.js            # 프로덕션 환경 실행
└── test-env.js        # 테스트 환경 실행
```

## 확장성

이 프로젝트는 다음과 같은 확장성을 제공합니다:

- **환경별 설정**: 개발/프로덕션/테스트 환경 분리
- **모듈화**: 각 기능별 모듈 분리
- **설정 중앙화**: 모든 설정을 한 곳에서 관리
- **로깅 시스템**: 환경별 로그 레벨 조정
- **에러 핸들링**: 통합된 에러 처리

## 개발자 일지

### 정규식 활용 고민 과정

#### 1단계: 초기 접근 - 단순 split 방식
```javascript
// 기본 구분자 처리
const numbers = input.split(/[,:]/).map(str => str.trim());
```

#### 2단계: 단일 커스텀 구분자 처리
```javascript
// "//;\n1;2;3" 형식 처리
const customDelimiter = delimiterPart.substring(2);
const numbers = numbersPart.split(customDelimiter);
```
**고민**: 커스텀 구분자를 동적으로 처리하면서 확장성에 대한 고민이 시작되었습니다.

#### 3단계: 다중 커스텀 구분자 - 정규식 도입
```javascript
// 정규식으로 구분자들 추출: /\[(.*?)\]/g
const delimiterRegex = /\[(.*?)\]/g;
const delimiters = [];
let match;

while ((match = delimiterRegex.exec(delimiterPart)) !== null) {
  delimiters.push(match[1]);
}

// 특수문자 이스케이프 처리
const escapedDelimiters = delimiters.map(delimiter => 
  delimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
);

// 구분자들을 정규식으로 결합
const combinedRegex = new RegExp(escapedDelimiters.join('|'), 'g');
```
**고민**: 
- 정규식 메타문자 이스케이프의 중요성
- 성능 vs 가독성의 트레이드오프
- 확장성을 고려한 구조 설계

#### 4단계: Parser 구조 설계 - OCP 원칙 적용
```javascript
// 입력 타입 감지
detectInputType(input) {
  if (input.startsWith('//')) {
    return this.hasMultipleDelimiters(input) ? 'multiple' : 'single';
  }
  return 'default';
}

// 타입별 파싱 실행
parseByType(input, type) {
  switch (type) {
    case 'multiple': return this.parseMultipleDelimiters(input);
    case 'single': return this.parseSingleDelimiter(input);
    case 'default': return this.parseDefaultDelimiter(input);
  }
}
```
**고민**: 
- 단일 책임 원칙 (SRP) 적용
- 개방-폐쇄 원칙 (OCP) 적용
- 유지보수성과 테스트 용이성 확보

#### 5단계: 예외 처리 강화
```javascript
// 음수 체크
checkNegativeNumbers(input) {
  const negativeNumbers = this.findNegativeNumbers(input);
  if (negativeNumbers.length > 0) {
    throw new Error(this.errorMessages.NEGATIVE_NUMBER);
  }
}

// 구분자 형식 검증
validateDelimiterFormat(input) {
  let normalizedInput = input;
  if (input.includes('\\n')) {
    normalizedInput = input.replace(/\\n/g, '\n');
  }
  // ... 검증 로직
}
```
**고민**: 
- 사용자 입력의 다양성 처리
- 에러 메시지의 일관성
- 디버깅 용이성

### 설계 발전 과정

#### 초기 설계 (1-2단계)
- 단순한 함수 기반 접근
- 하드코딩된 로직
- 테스트 어려움

#### 중기 설계 (3-4단계)
- 클래스 기반 모듈화
- 정규식 활용
- 역할 분리 시작

#### 최종 설계 (5-7단계)
- 완전한 모듈 분리
- 환경 설정 중앙화
- 예외 처리 통합
- 로깅 시스템 구축

### 학습 포인트

1. **정규식의 위력**: 이전에 지나치던 정규식의 패턴을 다시 한번 붙잗아 생각하고, 복잡한 패턴 매칭에서 정규식이 갖는 파워가 얼마나 강력한지 깨달았습니다.
2. **설계 원칙의 중요성**: SRP, OCP 같은 원칙들이 실제로 코드 품질을 크게 향상시킨다고 생각 하여 적용시켰습니다.
3. **점진적 개선**: 이전에는 한번에 한 기능씩 뭉탱이로 commit을 한 부분이 있었는데, 새로운 commit 방식을 통해서 내가 나의 단계별 진행 사항을 같이 공유하고, 또한 롤백 시킬때의 편리함, 강함을 지닐수 있도록 하도록 하는것에 중요성을 느꼈습니다.
4. **테스트 주도 개발**: 각 단계마다 테스트를 통과시키면서 안정성을 확보 하도록 노력했습니다.