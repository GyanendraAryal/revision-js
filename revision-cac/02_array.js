const marvel_heros = ["thor", "hunk", "ironman", "spiderman"];
const dc_heros = ["superman", "batman", "flash", "zod"];

// Push

// marvel_heros.push(dc_heros): whole array as a single element
// console.log(marvel_heros);
// console.log(marvel_heros);
// console.log(marvel_heros[4]);
// console.log(marvel_heros[4][0]);

// Concat:- returns new array both in single array

// let newArr = marvel_heros.concat(dc_heros);
// console.log(newArr);

// Spread operator

// let newHeros = [...marvel_heros, ...dc_heros]
// console.log(newHeros);

// Flat method

// let special_array = [1,2,,3,[4,5,6],7,8,[9,10,[11,12,[13,14,[15,16]]]]]
// let new_special_array = special_array.flat(4)
// console.log(new_special_array);

//Using Array class
// console.log(Array.isArray("Gyanendra"))//false

// convert to array from string
// console.log(Array.from("Gyanendra"));

// convert to array from objects
let newObj = Array.from({ name: "Gyanendra", age: "22" });
// console.log(newObj); //Empty why
//  objects are not iterable and they dont have .lenght properties so converting objects to arry return empty array
// solution to this is to use Objects.keys(obj)

// let keyObj = Object.keys({ name: "Gyanendra", age: "22" })//only keys
// let valueObj = Object.values({ name: "Gyanendra", age: "22" })//only values
// let entObj = Object.entries({ name: "Gyanendra", age: "22" })//both key,values
// console.log(keyObj);
// console.log(valueObj);
// console.log(entObj);

// from multiple variables

let score1 = 100;
let score2 = 200;
let score3 = 300;
let score4 = 400;

let arrrr = Array.of(score1, score2, score3, score4);
let arrrrNew = Array.of(score1, score2, score3, score4);
console.log(arrrr);
console.log(arrrrNew);
