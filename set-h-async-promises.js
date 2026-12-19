// Set H: Async and promises
// Solve each function, then run: node set-h-async-promises.js

// H1. delay(ms, value)
// Return a promise that resolves to value after ms milliseconds.
function delay(ms, value) {
  // your code here
}

// H2. retry(fn, times)
// Call the async function fn. If it rejects, try again, up to `times` attempts in total.
// Resolve with the first successful result. If every attempt fails, reject with the last error.
function retry(fn, times) {
  // your code here
}

// H3. withTimeout(promise, ms)
// Resolve with the promise's value if it settles within ms.
// Otherwise reject with the string "Timeout". Use Promise.race.
function withTimeout(promise, ms) {
  // your code here
}

// H4. Predict the output, then check with node.
// console.log("A");
// setTimeout(() => console.log("B"), 0);
// Promise.resolve().then(() => console.log("C"));
// console.log("D");
// Your predicted order:

// H5. getUser(id)
// Use async/await with try/catch. Simulate a fetch with delay(50, ...).
// If id is 1, resolve { id: 1, name: "Ram" }. Otherwise throw an error.
// On error, return { id: null, name: "Guest" }.
async function getUser(id) {
  // your code here
}

// H6. summarize(promises)
// Use Promise.allSettled. Resolve with { ok: [values], failed: [reasons] }.
async function summarize(promises) {
  // your code here
}

// ---------- Tests ----------
(async () => {
  const v = await delay(10, "done");
  console.log(v === "done");

  let calls = 0;
  const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error("fail");
    return "ok";
  };
  console.log((await retry(flaky, 3)) === "ok" && calls === 3);

  console.log((await withTimeout(delay(5, "fast"), 100)) === "fast");
  try {
    await withTimeout(delay(200, "slow"), 20);
    console.log(false);
  } catch (err) {
    console.log(err === "Timeout");
  }

  console.log((await getUser(1)).name === "Ram");
  console.log((await getUser(2)).name === "Guest");

  const result = await summarize([Promise.resolve(1), Promise.reject("bad"), Promise.resolve(3)]);
  console.log(JSON.stringify(result.ok) === "[1,3]" && result.failed[0] === "bad");
})();
