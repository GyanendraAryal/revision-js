// function calculateCartPrice(...args: number[]) {
//     let sum = 0
//     for (let value of args) {
//         sum += value
//     }
//     return sum
// }
// let result: number = calculateCartPrice(10, 20, 30, 40, 50, 60, 70, 80, 90)
// console.log(result);

// Arrow functions

// type User = {
//     name?: string
//     age?: number
//     message?: (user: string) => void;
// }

// const newArr = (userObj: User) => {
//     console.log(`Name is ${userObj.name}`);
//     console.log(`Age is ${userObj.age}`);
//     userObj.message?.(userObj.name ? `Hello ${userObj.name}` : "Guest");

// }

// const user = {
//     name: "Raju Master",
//     age: 20,
//     message: function greeting(name: string) {
//         console.log(name);

//     }
// }
// newArr({
//     name: "Raju Master",
//     age: 20,
//     message: function greeting(name: string) {
//         console.log(name);

//     }
// })

// this keyword

// function myName() {
//   let name = "Assistant bor";
//   let age = 20;
//   let contact = "874235435";
//   console.log("MyName: ", this);
// }
// console.log(this);
// myName();

// this in Arrow function

// const newFunc = () => {
//   let username = "username";
//   console.log(this.username);//undefined
//   console.log(this);// empty object
// };
// newFunc()

//
// const sum = (num1, num2) => {
//   return num1 + num2;
// };
// console.log(sum(5,5));

// IFFE
(function get_weather() {
  console.log("It's cooooold11");
})();

// paramete function
(function get_price(price) {
  console.log(`It's price is $${price}`);
})(10);

// parameter arrow IFFE

((name) => {
    console.log(`Hello ${name}, Welcome!!`);

})("Bor")
