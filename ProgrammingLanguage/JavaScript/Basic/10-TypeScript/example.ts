// Compile: tsc example.ts
// Run: node example.js

function add(a: number, b: number): number {
  return a + b;
}

const user: { name: string; age: number } = { name: "Alice", age: 25 };

console.log(add(2, 3));
console.log(user);
