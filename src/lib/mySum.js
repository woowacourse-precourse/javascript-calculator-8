export default function mySum(input) {
  const inputArr = input.split("");

  const numbers = parseNumbers(inputArr);

  // 배열의 모든 숫자를 더함
  const sum = numbers.reduce((acc, cur) => acc + Number(cur), 0);

  return sum;
}

// 입력받은 문자열을 파싱하여 숫자만 존재하는 배열로 반환하는 함수
function parseNumbers(arr) {
  let separator = "";
  let numStrings = "";

  // 커스텀 구분자가 있는 경우
  if (arr[0] + arr[1] === "//" && arr[3] + arr[4] === "\\n") {
    separator = arr[2];

    // 커스텀 구분자 부분 제거 및 통일된 구분자로 변환 후 split하여 숫자만 남긴 배열 생성
    const body = arr.slice(5).join("");
    const unified = body.replaceAll(separator, ",").replaceAll(":", ",");

    numStrings = unified.split(",");
  } else {
    // 기본 구분자의 경우
    numStrings = arr.join("").split(/[,:]/);
  }

  // 숫자가 아닌 다른 값이 포함되어 있는지 확인
  const isAllNumbers = numStrings.every((t) => /^\d+$/.test(t));

  if (!isAllNumbers) {
    throw new Error("[ERROR]");
  }

  return numStrings;
}
