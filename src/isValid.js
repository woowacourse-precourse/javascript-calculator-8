function isValid(input) {
  if (input === "") return { isValid: true, delimiter: [",", ":"], value: "" };

  // 2자리 이하일 때: 숫자만 올 수 있음
  if (input.length <= 2) {
    if (!isNaN(input)) {
      return { isValid: true, delimiter: [",", ":"], value: input };
    }
    throw new Error(
      "[ERROR] 잘못된 수식입니다. 숫자 또는 올바른 구분자를 포함해야 합니다."
    );
  }

  //  기본 구분자 세팅
  let delimiter = [",", ":"];
  let value = input;

  // 커스텀 구분자 구문 검증
  if (input.startsWith("//")) {
    // 커스텀 구분자의 종료 index를 먼저 찾음
    const findEndOfCustomDelimiter = input.indexOf("\\n");

    // 없으면 에러
    if (findEndOfCustomDelimiter === -1)
      throw new Error("[ERROR] 커스텀 구분자의 입력 형식이 올바르지 않습니다.");

    // 있으면 올바른 커스텀 구분자인지 확인작업 들어감
    const customDelimiter = input.slice(2, findEndOfCustomDelimiter).trim();

    if (customDelimiter.length === 0)
      throw new Error("[ERROR] 커스텀 구분자가 비어있습니다.");
    if (customDelimiter >= "0" && customDelimiter <= "9")
      throw new Error("[ERROR] 커스텀 구분자로 숫자는 사용할 수 없습니다.");
    if (customDelimiter === " ")
      throw new Error("[ERROR] 커스텀 구분자는 공백이 될 수 없습니다.");

    delimiter.push(customDelimiter);
    value = input.substring(findEndOfCustomDelimiter + 2);
  }

  // 여기부터는 커스텀 구분자 제외하고 그 뒷부분만 확인함

  // 맨 처음 에러 처리 반복되는 부분
  if (value.length < 3 && isNaN(value))
    throw new Error("[ERROR] 수식의 형식이 올바르지 않습니다.");

  // 문자열 끝이 숫자인지 확인함
  const lastChar = value.at(-1); // 맨 뒤에 값 확인
  if (isNaN(lastChar))
    throw new Error("[ERROR] 마지막 문자는 숫자여야 합니다.");

  // 구분자 검증용
  let prevIsSeparator = true; // 초기값을 true로 설정해서 구분자 연속 여부 + 맨 처음 구분자 나타남 검증
  const chars = [...value];

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];

    if (!isNaN(ch) && ch !== " ") {
      // 숫자면 OK
      prevIsSeparator = false;
      continue;
    }

    if (delimiter.includes(ch)) {
      // 구분자가 연속되는지 검사
      if (prevIsSeparator) {
        throw new Error("[ERROR] 구분자의 사용법이 올바르지 않습니다.");
      }
      prevIsSeparator = true;
      continue;
    }
  }

  // 검증 통과
  return { isValid: true, delimiter, value };
}

export default isValid;
