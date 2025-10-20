export function getNumberFromString(input) {
  input = input.replace("\\n", "\n");
  const DEFAULT_SEPARATOR = [",", ":"];
  let separators = [...DEFAULT_SEPARATOR];
  let stringToSeparate = input;

  //커스텀 구분자가 있을 경우 해당 구분자 추가
  if (input.startsWith("//")) {
    const CUSTOM_INDEX = input.indexOf("\n");
    const CUSTOM_SEPARATOR = input.slice(2, CUSTOM_INDEX);
    stringToSeparate = input.slice(CUSTOM_INDEX + 1);
    separators.push(CUSTOM_SEPARATOR);
  }
  const escapeReg = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const pattern = new RegExp(separators.map(escapeReg).join("|"), "g");
  const result = stringToSeparate.split(pattern);

  return result.map(Number);
}
