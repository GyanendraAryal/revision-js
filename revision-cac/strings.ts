let name1: string = "hello"
let name2: string = " falano"


// console.log(name1 + name2);
// console.log(`${name1}${name2}`); //string interpolation

// Using objects

let newString = new String()
newString = "I'm new string"

// console.log(newString);
// console.log(typeof (newString));
// console.log(newString.toUpperCase());
// console.log(newString.charAt(5));
// console.log(newString.length);
// console.log(newString.indexOf("'"));
// console.log(newString.substring(0, 4));

// const anotherSlice = newString.slice(0,5)
// console.log(anotherSlice);
// const anotherSlice = newString.split(" ")
// console.log(anotherSlice);

let url = "www.gyanendraaryal%20com.np"
console.log(url);
const newUrl = url.replace("%20", ".")
console.log(newUrl);

