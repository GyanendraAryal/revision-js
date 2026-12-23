// while (true) {
//   let month = Number(prompt("Enter valid month up to 6: "));
//   switch (month) {
//     case 1:
//       console.log("January");
//       break;
//     case 2:
//       console.log("February");
//       break;
//     case 3:
//       console.log("March");
//       break;
//     case 4:
//       console.log("April");
//       break;
//     case 5:
//       console.log("May");
//       break;
//     case 6:
//       console.log("June");
//       break;
//     default:
//       console.log("Enter a valid month number");
//   }
// }

// Nullish coalescing opertor ??

let val1 = 0 ?? 5;
console.log(val1);//0
let val2 = null ?? 6;//6
console.log(val2);
let val3 = undefined ?? 6;//6
console.log(val3);
let val4 = null ?? undefined ?? 5 ?? 6;//5
console.log(val4);
