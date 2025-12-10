
const isValid = (a, b) => {
  if (typeof a !== "number" || typeof b !== "number") {
    return false;
  }
  return true;
};

const add = (a, b) => {
  if (!isValid(a, b)) return "Invalid input";
  return a + b;
};

const subtract = (a, b) => {
  if (!isValid(a, b)) return "Invalid input";
  return a - b;
};

const multiply = (a, b) => {
  if (!isValid(a, b)) return "Invalid input";
  return a * b;
};

const divide = (a, b) => {
  if (!isValid(a, b)) return "Invalid input";
  if (b === 0) return "Error: Division by zero";
  return a / b;
};

const power = (base, exponent) => {
  if (!isValid(base, exponent)) return "Invalid input";
  return Math.pow(base, exponent);
};

module.exports = { add, subtract, multiply, divide, power };
