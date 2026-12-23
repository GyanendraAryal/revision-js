// Find the first non repeating element of the array.

// let arr = [1, 2, 2, 3, 3, 4, 5, 5, 6]; //1,4,6

// let w = "welcome to usa";
// let obj = {};
// for (let v in w) {
//   if (w[v] != " ") {
//     obj[w[v]] = (obj[w[v]] ?? 0) + 1;
//   }
// }
// // console.log(obj);
// let firstletter = ""
// for (let key in obj) {
//     if (obj[key] == 1) {
//         firstletter = key
//         break
//     }
// }
// console.log(firstletter);
//

// Another way
let w = "welcome to usa";
let firstletter = "";

for (let v of w) {
  let count = 0;
  for (let innerv of w) {
    if (v == innerv) {
      count++;
    }
  }
  if (count == 1) {
    firstletter = v;
    break;
  }
}
console.log(firstletter);
