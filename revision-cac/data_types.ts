// Primitive and Non Primitive
// primitive = callby value (a copy is given not the memory reference)
// non primitive = call by reference (whole memory reference is given)

// Primitive
// --String
// --Number
// --Boolean
// --null
// --undefined
// --BigInt = 35727525752387534572875723457238752574n
// Symbol = used to make any value unique

// Reference type(Non Primitive)
// Array, Objects, Functions

let arryOne = ["superman", "ironman", "Batman"];
let obj = {
    name: "Gyanendra",
    age: 23,
};

function printMyName(name: string): string {
    return name;
}
const name1 = printMyName("Raju Master")
const name2 = printMyName("Assistant Engineer")
// console.log(name1)
// console.log(name2)
// console.log(arryOne)
// console.log(obj)

// console.log(arryOne[0]);
// console.log(obj.name);
// console.log(name2);


// let id: symbol = Symbol("hello")
// let nextId: symbol = Symbol("hello")

// console.log(id === nextId); // false
// console.log(id != nextId); // true

// const numberOne:bigint = 275757235798274538723785225235252252542n


// let myObj: { name: string, age: number, contact: string } = {
//     name: "Hello sarkar",
//     age: 234,
//     contact: "Jinda raha toh call karna"
// }
// console.log(myObj.name);
// console.log(myObj.age);
// console.log(myObj.contact);
