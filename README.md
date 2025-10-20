# JavaScript Calculator

확장 가능한 환경 설정을 갖춘 Node.js 기반 문자열 계산기 애플리케이션입니다.

## 🚀 시작하기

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

## 🔧 환경 설정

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

## 🧪 테스트

```bash
npm test
```

## 📁 프로젝트 구조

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

## 🔄 확장성

이 프로젝트는 다음과 같은 확장성을 제공합니다:

- **환경별 설정**: 개발/프로덕션/테스트 환경 분리
- **모듈화**: 각 기능별 모듈 분리
- **설정 중앙화**: 모든 설정을 한 곳에서 관리
- **로깅 시스템**: 환경별 로그 레벨 조정
- **에러 핸들링**: 통합된 에러 처리

## 📝 라이선스

Private