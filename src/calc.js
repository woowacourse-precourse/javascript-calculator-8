export function sumNumbers(nums) {
  // nums: number[] (validateNumbers() 결과)
  let total = 0;
  for (const n of nums) total += n;
  return total;
}
