
import { add, subtract, multiply, divide, power } from "./operations.js";

const results = {
  sum: add(20, 20),
  diff: subtract(40, 22),
  product: multiply(9, 8),
  quotient: divide(100, 20),
  pow: power(3, 3),
};

for (let data in results) {
  console.log(`${data} → ${results[data]}`);
}
