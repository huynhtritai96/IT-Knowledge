// Run: node destructuring.js

const user = { id: 42, isVerified: true };
const { id, isVerified } = user;

const colors = ["one", "two", "three"];
const [red, yellow, green] = colors;

console.log(id, isVerified);
console.log(red, yellow, green);
