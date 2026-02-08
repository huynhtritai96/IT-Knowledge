// Run: node async-await-promise.js

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Waited ${ms}ms`), ms);
  });
}

async function main() {
  const result = await delay(200);
  console.log(result);
}

main();
