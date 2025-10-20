const parseInput = (inputs) => {
  const formattedInput = inputs.replace(/\\n/g, "\n");

  let numbers;

  if (formattedInput.startsWith("//")) {
    const delimiterEndIndex = formattedInput.indexOf("\n");
    const customDelimiter = formattedInput.slice(2, delimiterEndIndex);
    const numbersString = formattedInput.slice(delimiterEndIndex + 1);

    numbers = numbersString
      .split(customDelimiter)
      .flatMap((part) => part.split(",").flatMap((p) => p.split(":")));
  } else {
    numbers = inputs.split(/[,:]/);
  }

  return numbers;
};

export default parseInput;
