// Run: node arrow-function.js

function sumClassic(a, b) {
  return a + b;
}

const sumArrow = (a, b) => a + b;

const square = (x) => {
  const result = x * x;
  return result;
};

console.log(sumClassic(2, 3));
console.log(sumArrow(2, 3));
console.log(square(5));
