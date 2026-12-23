// What is hoisting?
// Hosisting is the js default behavior of allocating memory to variables and functions before the code is execute, duing compilation time
// Only possible in var condition:
// 1:- Because the js engine initializes the var with undefined during compilation.
// 2:-But incase of let and const they are kept uninitialize until the code is executed

// console.log(a);//undefined
var a = 2;

// console.log(b);
const b = 6




demo()
function demo() {
    console.log("I'm inside demo");

}

// myFunc()
// let myFunc = () => {
//     console.log("i'm inside arrow func");

// }
