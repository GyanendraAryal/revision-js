// What is the difference between var,let and const

// 1:- var:-
// 1:- It acts like universal variable, meaning we can create multiple variables of  same name using var.
// 2:- The js engine initializes it during the compilation with undefined which makes possible of hoisting in var
// 3:- functional scope or global if outside the function

/*
2. let:-
- It is a way of defining variables and function in which we cannot define varialbes and function of same name twice with in the scope but can be reassign the value again and again
- Js engine initializes them during execution
-blocked scoped

3. const:-
- Way of creating variables and function where we cannot reassign the value again once the value is set. Though can be changed using some prototypical programming
- Cannot create the variables of same name twice
- block scoped
*/

// Comparision
// console.log(5 == "5");
// console.log(5 === "5");

// How to check palindrome string.
let userInput = prompt("Enter the string: ");
// console.log(userInput);

let reverseString = "";

for (let v in userInput) {
  reverseString = userInput[v] + reverseString;
}
// console.log(reverseString);
if (reverseString === userInput) {
  console.log(`${userInput} is palindrome string!`);
} else {
  console.log(`${userInput} is not a palindrome string!`);
}
