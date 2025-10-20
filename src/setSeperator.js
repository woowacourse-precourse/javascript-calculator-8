import { VALIDATES } from "./constants/messages.js";

function setSeperator(input) {
  const default_seperator = [",", ":"];
  const custom_seperator = [];

  if (input[0] === "/" && input[1] === "/") {
    input = input.slice(2);

    const [customs, _] = input.split("\\n");
    const arr = Array.isArray(customs) ? customs : [customs];
    //구분자 중에 숫자인것이 있는지 확인
    if (arr.some((c) => !Number.isNaN(Number(c))))
      throw new Error(VALIDATES.NOT_NUMBER_SEPERATOR);
    if (customs.length > 1)
      [...customs].forEach((c) => custom_seperator.push(c));
    else custom_seperator.push(customs);
  }
  return custom_seperator.length ? custom_seperator : default_seperator;
}

export default setSeperator;
