
const { add, subtract, multiply, divide, power } = require("./operations");

const sum = add(20, 10);
const diff = subtract(28, 10);
const product = multiply(6, 5);
const quotient = divide(50, 5);
const pow = power(2, 4);

const results = { sum, diff, product, quotient, pow };

for (const data in results) {
  console.log(`${data} → ${results[data]}`);
}
