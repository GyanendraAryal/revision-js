// let newArr = ["superman", "batman", "ironman", "ironyking"];

// // Filter
// newArr.filter((item) => {
//   //this loop is executed only when the condition is true
//   if (item != "superman") {
//     console.log(item);
//   }
// });

// let newNum = [12, 45, 7, 23, 89, 34, 56, 10, 68, 91];
// let num = [];
// newNum.filter((item) => {
//   if (item > 50) num.push(item);
// });
// console.log(num);

// Filter in array of book objects
// import { books } from "./books";
// let newBooks = books.filter((item) => {
//   // return item.genre == "Fantasy";
//   //   return item.publishedYear > "2002";
//   //   return item.author == "George Orwell";
//   return item.genre == "Psychology";
// });
// console.log(newBooks);

// Reduce method
// let initialValue = 0;
// let numbers = [
//   14, 7, 29, 3, 42, 18, 9, 55, 21, 36, 4, 48, 12, 31, 67, 25, 10, 83, 19, 44,
// ];

// let sumInitialValue = numbers.reduce(
//   (accumulator, currentValue) => accumulator + currentValue,
//   initialValue,
// );
// console.log(sumInitialValue);

import { shoppingCart } from "./shoppingCart";

const initialValue = 0;
const subTotal = shoppingCart.reduce(
  (acc, currVal) => (acc += currVal.price),
  initialValue,
);

const totalPrice = subTotal + subTotal * 0.13;
console.log(totalPrice);
