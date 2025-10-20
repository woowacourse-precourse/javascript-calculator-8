// 환경 설정 중앙 관리 모듈
import dotenv from 'dotenv';

// .env 파일 로드
dotenv.config();

// 환경 변수 기본값과 함께 설정
export const config = {
  // 애플리케이션 설정
  app: {
    name: process.env.APP_NAME || 'javascript-calculator',
    version: process.env.APP_VERSION || '1.0.0',
    env: process.env.NODE_ENV || 'development',
  },
  
  // 로깅 설정
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'simple',
    enabled: process.env.ENABLE_LOGGING === 'true',
  },
  
  // 계산기 설정
  calculator: {
    maxNumber: parseInt(process.env.MAX_NUMBER) || 1000,
    allowNegative: process.env.ALLOW_NEGATIVE === 'true',
    customDelimiter: process.env.CUSTOM_DELIMITER || ',',
  },
  
  // 개발 설정
  development: {
    debug: process.env.DEBUG === 'true',
    verbose: process.env.VERBOSE === 'true',
  },

  // 테스트 설정
  test: {
    mockInput: process.env.MOCK_INPUT === 'true',
    testMode: process.env.TEST_MODE === 'true',
  }
};

// 환경 체크 헬퍼 함수들
export const isDevelopment = () => config.app.env === 'development';
export const isProduction = () => config.app.env === 'production';
export const isTest = () => config.app.env === 'test';

// 로깅 헬퍼 함수
export const shouldLog = (level) => {
  const levels = { error: 0, warn: 1, info: 2, debug: 3 };
  return levels[level] <= levels[config.logging.level];
};

// 설정 검증
export const validateConfig = () => {
  const errors = [];
  
  if (config.calculator.maxNumber < 0) {
    errors.push('MAX_NUMBER must be positive');
  }
  
  if (!['info', 'debug', 'warn', 'error'].includes(config.logging.level)) {
    errors.push('LOG_LEVEL must be one of: info, debug, warn, error');
  }
  
  if (errors.length > 0) {
    throw new Error(`Configuration errors: ${errors.join(', ')}`);
  }
};

// 설정 정보 출력 (개발 모드에서만)
export const printConfig = () => {
  if (isDevelopment() && config.development.debug) {
    console.log('🔧 Configuration loaded:');
    console.log(`  App: ${config.app.name} v${config.app.version}`);
    console.log(`  Environment: ${config.app.env}`);
    console.log(`  Log Level: ${config.logging.level}`);
    console.log(`  Max Number: ${config.calculator.maxNumber}`);
    console.log(`  Allow Negative: ${config.calculator.allowNegative}`);
  }
};
