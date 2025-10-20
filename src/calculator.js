export function add(text) {
  let input = text;
  if (text && text.startsWith('"') && text.endsWith('"')) {
    input = text.slice(1, -1);
  }

  if (input && input.includes("\\n")) {
    input = input.replace(/\\n/g, "\n");
  }

  if (input === null || input.length === 0) {
    return 0;
  }

  let delimiter = /[,\:]/;
  let numbers = input;

  if (input.startsWith("//")) {
    const delimiterEndIndex = input.indexOf("\n");
    if (delimiterEndIndex === -1) {
      throw new Error("[ERROR] 커스텀 구분자 형식이 올바르지 않습니다.");
    }
    const customDelimiter = input.substring(2, delimiterEndIndex);
    const escapedDelimiter = customDelimiter.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );
    delimiter = new RegExp(escapedDelimiter);
    numbers = input.substring(delimiterEndIndex + 1);
  }

  const numberArray = numbers.split(delimiter);
  let sum = 0;
  for (const number of numberArray) {
    if (number === "") continue;
    const num = Number(number);

    sum += num;
  }

  return sum;
}
