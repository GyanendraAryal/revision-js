// const newObj = Math.PI;
// console.log(newObj.__proto__);

// const descriptor = Object.getOwnPropertyDescriptor(Math, "PI");
// console.log(descriptor);

const testObj = { test: "test", marks: 80 };
// console.log(Object.getOwnPropertyDescriptor(testObj, "marks"));
// console.log(
//   Object.defineProperty(testObj, "marks", {
//     writeable: false,
//     enumerable: false,
//   }),
// );

// Iterating in objects

// for (let [key, value] in Object.entries(testObj)) {
//   console.log(`${key}${value} `);
// }

// Object destructuring
let course = {
  name: "Js Basics",
  price: 999,
  duration: "3-months",
};
