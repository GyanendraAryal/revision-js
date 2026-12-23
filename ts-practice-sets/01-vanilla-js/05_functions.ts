// Topic: Function Typing (Parameters, Return Types, Optional Params, Async Promises)
// Run with: bun 01-vanilla-js/05_functions.ts

// TODO 1: Add parameter types and return type (`number`) to `calculateTotal`
// `discount` should be an optional parameter (default to 0 if not passed)
function calculateTotal(price, quantity, discount) {
  return price * quantity - (discount ?? 0);
}

// TODO 2: Type this function so it returns `void`
function logMessage(message: string) {
  console.log(`[LOG]: ${message}`);
}

// TODO 3: Type this async function so its return type is `Promise<string>`
async function fetchGreeting(name: string) {
  return `Welcome back, ${name}!`;
}

async function main() {
  console.log("Total:", calculateTotal(50, 3, 10));
  logMessage("Calculation complete");
  const msg = await fetchGreeting("Gyanendra");
  console.log(msg);
}

main();
