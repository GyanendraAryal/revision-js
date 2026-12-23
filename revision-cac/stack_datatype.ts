// Stack - Call by value

let myYoutube: string = "gyanenda@gmail.com"
console.log(myYoutube); //gyanenda@gmail.com
let anotherChannel = myYoutube
console.log(anotherChannel); //gyanenda@gmail.com
myYoutube = "another"
console.log(myYoutube); //another
console.log(anotherChannel); //gyanenda@gmail.com
