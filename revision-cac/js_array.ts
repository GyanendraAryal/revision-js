// Array are non pirimitive data type(object) and follow shallow copy, meaning when the array is copied the new copy of the array also points to the same memory location as the original one.

// let myArr = [1, 2, 3, 4, 5, 6]

// let newArr = myArr
// console.log(myArr);
// newArr = [4, 5, 6, 7, 8]
// console.log(newArr);

let myArr = [1, 2, 3, 4, 5, 6]
// Few methods
myArr.push(7)
// console.log(myArr);
myArr.pop()
// console.log(myArr);

myArr.unshift(0) //Adds value to the font of the arry
// console.log(myArr);

myArr.shift()//removes the first element
// console.log(myArr);

// let myNewArr = [1,2,3,4,5,6]

// let newArrr = myNewArr.join("-")
// console.log(newArrr);


// Slice
let myNewArr = [1, 2, 3, 4, 5, 6]

// console.log("Slice", myNewArr);
// const newArrr = myNewArr.slice(0, 3)
// console.log("Slice", newArrr);
// console.log("Slice", myNewArr);

// Splice

console.log("Splice", myNewArr);
const nextnewArrr = myNewArr.splice(0, 3)
console.log("Splice", nextnewArrr);
console.log("Splice", myNewArr);




