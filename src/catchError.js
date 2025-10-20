export function catchError(numbers) {
  const NEGATIVE_NUMBERS = numbers.filter((n) => n < 0);

  //음수거나 잘못된 입력일시 나오는 NaN이 나올경우
  if ((NEGATIVE_NUMBERS.length > 0) | numbers.some((n) => isNaN(n))) {
    throw new Error("[ERROR]");
  }
}
