const validateStringInput = (stringInput) => {
  if (typeof stringInput !== "string") throw new Error("[ERROR]");
};

export default validateStringInput;
