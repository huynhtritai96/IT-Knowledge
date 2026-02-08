// Run: node datatype.js

const aNull = null;
const aUndefined = undefined;
const aBoolean = true;
const aNumber = 25;
const aString = "Hello";
const aSymbol = Symbol("id");
const aBigint = 9007199254740993n;

const anObject = { name: "Alice", age: 25 };
const anArray = ["VietNam", "Lao", "Cambodia"];

console.log(typeof aNull, aNull); // typeof null is "object" (legacy quirk)
console.log(typeof aUndefined, aUndefined);
console.log(typeof aBoolean, aBoolean);
console.log(typeof aNumber, aNumber);
console.log(typeof aString, aString);
console.log(typeof aSymbol, aSymbol);
console.log(typeof aBigint, aBigint);
console.log(typeof anObject, anObject);
console.log(Array.isArray(anArray), anArray);
