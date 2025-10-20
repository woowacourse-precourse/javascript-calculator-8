import { FlatCompat } from "@eslint/eslintrc";
import pluginJs from "@eslint/js";
import prettier from "eslint-config-prettier";
import globals from "globals";
import path from "path";
import { fileURLToPath } from "url";

// CommonJS의 __filename, __dirname 변수를 ESM에서 사용하기 위한 설정
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 예전 방식의 ESLint 설정을 Flat Config에서 사용하기 위한 호환성 헬퍼
const compat = new FlatCompat({
  baseDirectory: __dirname,
});

export default [
  // ESLint 기본 추천 규칙
  pluginJs.configs.recommended,

  // Airbnb 스타일 가이드 적용
  ...compat.extends("eslint-config-airbnb-base"),

  // Prettier와 충돌하는 스타일 관련 규칙 비활성화 (반드시 맨 마지막에 위치)
  prettier,

  // 프로젝트 전체에 적용될 공통 규칙
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest, // Jest 테스트 환경 전역 변수 추가
      },
      ecmaVersion: "latest",
    },
    rules: {
      "import/extensions": ["error", "ignorePackages"], // 로컬 모듈 import 시 확장자(.js) 필수
      "class-methods-use-this": "off", // 클래스 메소드에서 this를 사용하지 않아도 되도록 허용
      "no-console": "off", // console.log 사용 허용
      "no-plusplus": ["error", { allowForLoopAfterthoughts: true }],
      "lines-between-class-members": [
        "error",
        "always",
        { exceptAfterSingleLine: true },
      ],
    },
  },

  // 특정 과제 폴더에만 적용할 규칙 (예시)
  {
    files: ["javascript-racingcar-7/src/**/*.js"],
    rules: {
      "max-depth": ["error", 2], // 들여쓰기 깊이 제한
      "max-lines-per-function": ["error", { max: 15 }], // 함수 라인 수 제한
    },
  },

  // eslint.config.js 파일 자체에 대한 규칙 (오류 해결용)
  {
    files: ["eslint.config.js"],
    rules: {
      "no-underscore-dangle": "off", // `__dirname` 등 밑줄 사용 허용
      "import/no-extraneous-dependencies": ["error", { packageDir: __dirname }],
    },
  },
];
