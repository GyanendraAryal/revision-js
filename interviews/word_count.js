let senString = "Agentic AI is a growing field";

let letterCount = {};

// for (let v in senString) {
//   if (senString[v]) {
//     letterCount[senString[v]] = (letterCount[senString[v]] ?? 0) + 1;
//   }
// }
for (let v in senString) {
  if (senString[v] != " ") {
    letterCount[senString[v]] = (letterCount[senString[v]] ?? 0) + 1;
  }
}
console.log(letterCount);
