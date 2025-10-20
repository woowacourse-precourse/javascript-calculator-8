// 유틸리티 함수들을 모아놓은 모듈
// 추후 공통 함수들을 여기에 추가할 예정

export const isEmpty = (str) => {
  return !str || str.trim().length === 0;
};

export const isNumber = (str) => {
  return !isNaN(str) && !isNaN(parseFloat(str));
};
