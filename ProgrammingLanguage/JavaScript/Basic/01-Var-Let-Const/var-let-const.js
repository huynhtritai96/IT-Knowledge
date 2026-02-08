// Run: node var-let-const.js

var legacy = "var can be re-declared";
var legacy = "var re-declared"; // allowed

let counter = 0;
counter = counter + 1; // ok

const appName = "IT-Knowledge"; // const cannot be reassigned

const user = { name: "Alice" };
user.name = "Bob"; // object contents can change

console.log({ legacy, counter, appName, user });
