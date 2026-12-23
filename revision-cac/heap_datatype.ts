// Heap - call by reference
// Array, Object, function
let object1: { name: string, age:number } = {
    name: "falano",
    age:23
}

let object2 = object1
console.log(object1);
console.log(object2);

object1.name = "normie"
object1.age = 15

console.log(object1); //normie
console.log(object2); //15

