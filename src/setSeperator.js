async function setSeperator(input) {
  const default_seperator = [",", ":"];
  const custom_seperator = [];

  if (input[0] === "/" && input[1] === "/") {
    input = input.slice(2);

    const [customs, numbers] = input.split("\\n");
    if (customs.length > 1)
      [...customs].forEach((c) => custom_seperator.push(c));
    else custom_seperator.push(customs);
  }
  if (custom_seperator.length) return custom_seperator;
  else return default_seperator;
}

export default setSeperator;
