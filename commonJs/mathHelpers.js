const square = (n) => n * n;

const cube = (n) => n * n * n;

const sqrt = (n) => {
  if (n < 0) return "Error: Negative value";
  return Math.sqrt(n);
};

module.exports = { square, cube, sqrt };
