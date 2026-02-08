// Run: node optional-chaining-nullish.js

const adventurer = {
  name: "Alice",
  cat: { name: "Dinah" },
};

const dogName = adventurer.dog?.name; // undefined
const nickname = adventurer.nickname ?? "No nickname";

console.log(dogName);
console.log(nickname);
